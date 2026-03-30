import { useEffect, useRef, useCallback, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Stage, Layer, Rect, Line, Text, Transformer, Group,
} from 'react-konva';
import {
  Save, Download, FileDown, ArrowLeft, Edit2,
  RefreshCw, Ruler, Check,
} from 'lucide-react';
import toast from 'react-hot-toast';
import usePlanStore from '../store/usePlanStore';
import useAuthStore from '../store/useAuthStore';
import { getFloor, saveFloor, updateFloor } from '../api/floorsAPI';
import { exportAsPNG, exportAsPDF, getThumbnail } from '../utils/exportUtils';
import ToolPanel from '../components/ToolPanel';
import PropertiesPanel from '../components/PropertiesPanel';

const GRID_COLOR = 'rgba(59,130,246,0.08)';
const GRID_SIZE = 20;

// ── Snap to grid ─────────────────────────────────────────────
const snap = (v) => Math.round(v / GRID_SIZE) * GRID_SIZE;

// ── Default size for new elements ────────────────────────────
const DEFAULT_SIZES = {
  room:    { width: 160, height: 120, fill: '#1e3a5f', label: 'Room' },
  door:    { width:  60, height:  10, fill: '#f59e0b', label: 'Door' },
  window:  { width:  80, height:   8, fill: '#06b6d4', label: 'Window' },
  bed:     { width: 100, height:  60, fill: '#2563eb', label: 'Bed' },
  sofa:    { width: 120, height:  40, fill: '#7c3aed', label: 'Sofa' },
  table:   { width:  80, height:  60, fill: '#b45309', label: 'Table' },
  chair:   { width:  40, height:  40, fill: '#374151', label: 'Chair' },
  toilet:  { width:  40, height:  40, fill: '#94a3b8', label: 'Toilet' },
};

const Editor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    elements, planId, planName, setPlanId, setPlanName, isDirty, setDirty,
    addElement, updateElement, selectedId, selectElement, clearSelection,
    activeTool, undo, redo, canUndo, canRedo,
    stageScale, setStageScale, stagePos, setStagePos,
    loadLayout, getLayout, showGrid,
  } = usePlanStore();

  const stageRef = useRef(null);
  const transformerRef = useRef(null);
  const stageContainerRef = useRef(null);

  const [stageSize, setStageSize] = useState({ width: 800, height: 600 });
  const [editingName, setEditingName] = useState(false);
  const [nameInput, setNameInput] = useState(planName);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  // ── Responsive stage size ─────────────────────────────────
  useEffect(() => {
    const updateSize = () => {
      if (stageContainerRef.current) {
        const { offsetWidth, offsetHeight } = stageContainerRef.current;
        setStageSize({ width: offsetWidth, height: offsetHeight });
      }
    };
    updateSize();
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, []);

  // ── Load plan from API or keep existing state ─────────────
  useEffect(() => {
    if (id === 'new') {
      // If no elements, it's truly blank
      setLoading(false);
      setNameInput(planName);
      return;
    }
    // Load existing plan
    const load = async () => {
      try {
        const { data } = await getFloor(id);
        loadLayout(data.layout, data._id, data.name);
        setNameInput(data.name);
      } catch {
        toast.error('Failed to load plan');
        navigate('/dashboard');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [id]);

  // ── Sync transformer to selected node ────────────────────
  useEffect(() => {
    if (!transformerRef.current || !stageRef.current) return;
    const stage = stageRef.current;
    if (selectedId) {
      const node = stage.findOne(`#${selectedId}`);
      if (node) {
        transformerRef.current.nodes([node]);
        transformerRef.current.getLayer().batchDraw();
        return;
      }
    }
    transformerRef.current.nodes([]);
    transformerRef.current.getLayer()?.batchDraw();
  }, [selectedId, elements]);

  // ── Keyboard shortcuts ───────────────────────────────────
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
      if ((e.ctrlKey || e.metaKey) && e.key === 'z') { e.preventDefault(); undo(); }
      if ((e.ctrlKey || e.metaKey) && (e.key === 'y' || (e.shiftKey && e.key === 'z'))) { e.preventDefault(); redo(); }
      if (e.key === 'Delete' || e.key === 'Backspace') {
        if (selectedId) {
          usePlanStore.getState().removeElement(selectedId);
        }
      }
      if (e.key === 'Escape') clearSelection();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedId]);

  // ── Auto-save every 30 seconds ───────────────────────────
  useEffect(() => {
    if (!isDirty || !planId) return;
    const timer = setTimeout(() => handleSave(true), 30000);
    return () => clearTimeout(timer);
  }, [isDirty, elements]);

  // ── Draw grid lines ───────────────────────────────────────
  const renderGrid = useCallback(() => {
    if (!showGrid) return null;
    const lines = [];

    // Viewport coordinates accounting for zoom and pan
    const startX = Math.floor((-stagePos.x / stageScale) / GRID_SIZE) * GRID_SIZE;
    const endX = startX + (stageSize.width / stageScale);
    const startY = Math.floor((-stagePos.y / stageScale) / GRID_SIZE) * GRID_SIZE;
    const endY = startY + (stageSize.height / stageScale);

    // Keep line width consistent visually regardless of zoom
    const strokeW = 1 / stageScale;

    for (let x = startX; x <= endX + GRID_SIZE; x += GRID_SIZE) {
      lines.push(
        <Line key={`v${x}`} points={[x, startY - GRID_SIZE, x, endY + GRID_SIZE]}
          stroke={GRID_COLOR} strokeWidth={strokeW} listening={false} />
      );
    }
    for (let y = startY; y <= endY + GRID_SIZE; y += GRID_SIZE) {
      lines.push(
        <Line key={`h${y}`} points={[startX - GRID_SIZE, y, endX + GRID_SIZE, y]}
          stroke={GRID_COLOR} strokeWidth={strokeW} listening={false} />
      );
    }
    return lines;
  }, [stageSize, showGrid, stagePos, stageScale]);

  // ── Stage click → add element ─────────────────────────────
  const handleStageClick = (e) => {
    if (activeTool === 'select') {
      if (e.target === e.target.getStage()) clearSelection();
      return;
    }
    const stage = stageRef.current;
    const pos = stage.getRelativePointerPosition();
    const tool = activeTool; // room | door | window | bed | sofa | table | chair
    const defaults = DEFAULT_SIZES[tool] || DEFAULT_SIZES.room;

    // Snap top-left exactly to the grid intersection clicked
    const snappedX = snap(pos.x);
    const snappedY = snap(pos.y);

    const newEl = {
      id: `el_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      type: ['bed','sofa','table','chair','toilet'].includes(tool) ? 'furniture' : tool,
      subType: ['bed','sofa','table','chair','toilet'].includes(tool) ? tool : undefined,
      x: snappedX,
      y: snappedY,
      width: defaults.width,
      height: defaults.height,
      fill: defaults.fill,
      label: defaults.label,
      rotation: 0,
    };
    addElement(newEl);
    selectElement(newEl.id);
    // Switch back to select after placing
    usePlanStore.getState().setActiveTool('select');
  };

  // ── Wheel zoom ────────────────────────────────────────────
  const handleWheel = (e) => {
    e.evt.preventDefault();
    const stage = stageRef.current;
    const oldScale = stage.scaleX();
    const pointer = stage.getPointerPosition();
    const dir = e.evt.deltaY < 0 ? 1.1 : 1 / 1.1;
    const newScale = Math.min(Math.max(oldScale * dir, 0.2), 5);
    setStageScale(newScale);

    const mousePointTo = {
      x: (pointer.x - stage.x()) / oldScale,
      y: (pointer.y - stage.y()) / oldScale,
    };
    setStagePos({
      x: pointer.x - mousePointTo.x * newScale,
      y: pointer.y - mousePointTo.y * newScale,
    });
  };

  // ── Element drag end → snap ───────────────────────────────
  const handleDragEnd = (e, id) => {
    updateElement(id, {
      x: snap(e.target.x()),
      y: snap(e.target.y()),
    });
  };

  // ── Transformer change end → snap + update ────────────────
  const handleTransformEnd = (e, id) => {
    const node = e.target;
    const scaleX = node.scaleX();
    const scaleY = node.scaleY();
    node.scaleX(1);
    node.scaleY(1);
    updateElement(id, {
      x: snap(node.x()),
      y: snap(node.y()),
      width: Math.max(GRID_SIZE, snap(node.width() * scaleX)),
      height: Math.max(GRID_SIZE, snap(node.height() * scaleY)),
      rotation: node.rotation(),
    });
  };

  // ── Save ─────────────────────────────────────────────────
  const handleSave = async (silent = false) => {
    setSaving(true);
    try {
      const thumbnail = getThumbnail(stageRef);
      const layout = getLayout();
      const payload = { name: planName, layout, thumbnail };

      if (planId && id !== 'new') {
        await updateFloor(planId, payload);
        setDirty(false);
        if (!silent) toast.success('Plan saved!');
      } else {
        const { data } = await saveFloor(payload);
        setPlanId(data._id);
        setDirty(false);
        if (!silent) toast.success('Plan saved!');
        navigate(`/editor/${data._id}`, { replace: true });
      }
    } catch (err) {
      if (!silent) {
        const msg = err.response?.data?.message || 'Save failed';
        toast.error(msg);
        if (err.response?.data?.limitReached) navigate('/subscription');
      }
    } finally {
      setSaving(false);
    }
  };

  // ── Name edit ─────────────────────────────────────────────
  const handleNameSave = () => {
    setPlanName(nameInput.trim() || 'Untitled Plan');
    setEditingName(false);
  };

  // ── Element type styles ───────────────────────────────────
  const getStroke = (type) => {
    if (type === 'door') return '#f59e0b';
    if (type === 'window') return '#06b6d4';
    if (type === 'furniture') return '#6b7280';
    return '#3b82f6';
  };

  if (loading) {
    return (
      <div className="h-screen bg-gray-50 dark:bg-dark-900 flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <svg className="animate-spin w-10 h-10 text-blue-500" viewBox="0 0 24 24" fill="none">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
          </svg>
          <p className="text-gray-500 dark:text-gray-400">Loading plan...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen bg-gray-50 dark:bg-dark-900 flex flex-col overflow-hidden">
      {/* ── Top Bar ────────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-4 py-2.5 glass transition-colors-dark transition-colors border-b border-gray-200 dark:border-white/5 z-20 flex-shrink-0">
        <button onClick={() => navigate('/dashboard')} className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:text-white hover:bg-white/10 transition-all duration-200">
          <ArrowLeft className="w-5 h-5" />
        </button>

        {/* Plan name */}
        <div className="flex items-center gap-2 flex-1">
          {editingName ? (
            <div className="flex items-center gap-2">
              <input
                autoFocus
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                onBlur={handleNameSave}
                onKeyDown={(e) => { if (e.key === 'Enter') handleNameSave(); if (e.key === 'Escape') setEditingName(false); }}
                className="input py-1.5 text-sm w-48"
              />
              <button onClick={handleNameSave} className="p-1.5 rounded-lg text-green-400 hover:bg-green-500/10 transition-colors">
                <Check className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => { setEditingName(true); setNameInput(planName); }}
              className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white hover:text-blue-400 transition-colors"
            >
              {planName}
              <Edit2 className="w-3.5 h-3.5 text-gray-500" />
            </button>
          )}

          {isDirty && (
            <span className="text-xs text-yellow-400/70 flex items-center gap-1">
              <RefreshCw className="w-3 h-3" /> Unsaved
            </span>
          )}
        </div>

        {/* Unit toggle */}
        <div className="flex items-center gap-1 px-2 py-1 rounded-lg glass transition-colors text-xs">
          <Ruler className="w-3.5 h-3.5 text-gray-500 dark:text-gray-400" />
          {['ft', 'm'].map((u) => (
            <button
              key={u}
              onClick={() => usePlanStore.getState().setUnit(u)}
              className={`px-2 py-0.5 rounded ${usePlanStore.getState().unit === u ? 'bg-blue-500 text-gray-900 dark:text-white' : 'text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:text-white'} transition-all`}
            >
              {u}
            </button>
          ))}
        </div>

        {/* Export buttons */}
        <button
          onClick={() => exportAsPNG(stageRef, planName)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:text-white hover:bg-white/10 border border-gray-300 dark:border-white/10 transition-all duration-200"
          title="Export as PNG"
        >
          <Download className="w-4 h-4" /> PNG
        </button>
        <button
          onClick={() => exportAsPDF(stageRef, planName, planName)}
          className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:text-white hover:bg-white/10 border border-gray-300 dark:border-white/10 transition-all duration-200"
          title="Export as PDF"
        >
          <FileDown className="w-4 h-4" /> PDF
        </button>

        {/* Save */}
        <button
          onClick={() => handleSave(false)}
          disabled={saving}
          className={`btn-primary py-1.5 px-4 text-sm ${saving ? 'opacity-70' : ''}`}
        >
          {saving ? (
            <svg className="animate-spin w-4 h-4" viewBox="0 0 24 24" fill="none">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z" />
            </svg>
          ) : (
            <Save className="w-4 h-4" />
          )}
          {saving ? 'Saving...' : 'Save'}
        </button>
      </div>

      {/* ── Main Editor Layout ──────────────────────────────── */}
      <div className="flex flex-1 overflow-hidden">
        {/* Tool Panel */}
        <ToolPanel />

        {/* Canvas */}
        <div
          ref={stageContainerRef}
          className="flex-1 relative overflow-hidden cursor-crosshair editor-bg"
          style={{ cursor: activeTool === 'select' ? 'default' : 'crosshair' }}
        >
          <Stage
            ref={stageRef}
            width={stageSize.width}
            height={stageSize.height}
            scaleX={stageScale}
            scaleY={stageScale}
            x={stagePos.x}
            y={stagePos.y}
            onClick={handleStageClick}
            onWheel={handleWheel}
            draggable={false}
          >
            {/* Grid layer */}
            <Layer listening={false}>
              {renderGrid()}
            </Layer>

            {/* Elements layer */}
            <Layer>
              {elements.map((el) => (
                <Group
                  key={el.id}
                  id={el.id}
                  x={el.x}
                  y={el.y}
                  rotation={el.rotation || 0}
                  draggable={activeTool === 'select'}
                  onClick={(e) => {
                    e.cancelBubble = true;
                    if (activeTool === 'select') selectElement(el.id);
                  }}
                  dragBoundFunc={(pos) => ({
                    x: snap(pos.x),
                    y: snap(pos.y),
                  })}
                  onDragEnd={(e) => handleDragEnd(e, el.id)}
                  onTransformEnd={(e) => handleTransformEnd(e, el.id)}
                >
                  <Rect
                    width={el.width}
                    height={el.height}
                    fill={el.fill || '#1e3a5f'}
                    stroke={selectedId === el.id ? '#60a5fa' : getStroke(el.type)}
                    strokeWidth={selectedId === el.id ? 2.5 / stageScale : 1.5 / stageScale}
                    cornerRadius={el.type === 'room' ? 4 : 2}
                    shadowEnabled={selectedId === el.id}
                    shadowColor="#3b82f6"
                    shadowBlur={12}
                    shadowOpacity={0.4}
                    opacity={0.85}
                  />
                  {/* Dimension label */}
                  {el.type === 'room' && el.width > 60 && el.height > 30 && (
                    <>
                      <Text
                        text={el.label || 'Room'}
                        x={8}
                        y={8}
                        fontSize={12}
                        fill="#e2e8f0"
                        fontFamily="Inter, sans-serif"
                        fontStyle="500"
                        width={el.width - 16}
                        ellipsis
                      />
                      <Text
                        text={`${(el.width / GRID_SIZE).toFixed(0)} × ${(el.height / GRID_SIZE).toFixed(0)} ft`}
                        x={8}
                        y={el.height - 20}
                        fontSize={9}
                        fill="#94a3b8"
                        fontFamily="Inter, sans-serif"
                        width={el.width - 16}
                      />
                    </>
                  )}
                  {(el.type === 'door' || el.type === 'window') && (
                    <Text
                      text={el.label || el.type}
                      x={2}
                      y={el.height + 4}
                      fontSize={9}
                      fill="#94a3b8"
                      fontFamily="Inter, sans-serif"
                    />
                  )}
                  {el.type === 'furniture' && el.width > 40 && el.height > 20 && (
                    <Text
                      text={el.label || el.subType || 'Furniture'}
                      x={4}
                      y={el.height / 2 - 6}
                      fontSize={10}
                      fill="#e2e8f0"
                      fontFamily="Inter, sans-serif"
                      width={el.width - 8}
                      align="center"
                    />
                  )}
                </Group>
              ))}

              {/* Transformer */}
              <Transformer
                ref={transformerRef}
                borderStroke="#60a5fa"
                borderStrokeWidth={1.5}
                anchorStroke="#60a5fa"
                anchorFill="#0f172a"
                anchorSize={8}
                anchorCornerRadius={2}
                rotateEnabled={true}
                keepRatio={false}
                enabledAnchors={[
                  'top-left','top-center','top-right',
                  'middle-left','middle-right',
                  'bottom-left','bottom-center','bottom-right',
                ]}
                boundBoxFunc={(oldBox, newBox) => {
                  newBox.width = Math.max(GRID_SIZE, snap(newBox.width));
                  newBox.height = Math.max(GRID_SIZE, snap(newBox.height));
                  return newBox;
                }}
              />
            </Layer>
          </Stage>

          {/* Zoom indicator */}
          <div className="absolute bottom-4 left-4 px-2 py-1 glass transition-colors rounded-lg text-xs text-gray-500 dark:text-gray-400 font-mono pointer-events-none">
            {Math.round(stageScale * 100)}% • {elements.length} elements
          </div>

          {/* Keyboard hints */}
          <div className="absolute bottom-4 right-4 glass transition-colors rounded-lg px-3 py-2 text-xs text-gray-500 pointer-events-none space-y-0.5">
            <div><kbd className="bg-gray-100 dark:bg-dark-700 px-1 rounded">Ctrl+Z</kbd> Undo</div>
            <div><kbd className="bg-gray-100 dark:bg-dark-700 px-1 rounded">Del</kbd> Delete</div>
            <div><kbd className="bg-gray-100 dark:bg-dark-700 px-1 rounded">Scroll</kbd> Zoom</div>
          </div>
        </div>

        {/* Properties Panel */}
        <PropertiesPanel />
      </div>
    </div>
  );
};

export default Editor;

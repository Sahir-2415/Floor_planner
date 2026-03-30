import {
  MousePointer2, Square, DoorOpen, Minus,
  BedDouble, Sofa, Table2, Armchair, Bath,
  Grid3x3, Undo2, Redo2, ZoomIn, ZoomOut, RotateCcw
} from 'lucide-react';
import usePlanStore from '../store/usePlanStore';

const tools = [
  { id: 'select',  label: 'Select',   icon: MousePointer2, group: 'basic' },
  { id: 'room',    label: 'Room',     icon: Square,        group: 'basic' },
  { id: 'door',    label: 'Door',     icon: DoorOpen,      group: 'basic' },
  { id: 'window',  label: 'Window',   icon: Minus,         group: 'basic' },
  { id: 'bed',     label: 'Bed',      icon: BedDouble,     group: 'furniture' },
  { id: 'sofa',    label: 'Sofa',     icon: Sofa,          group: 'furniture' },
  { id: 'table',   label: 'Table',    icon: Table2,        group: 'furniture' },
  { id: 'chair',   label: 'Chair',    icon: Armchair,      group: 'furniture' },
  { id: 'toilet',  label: 'Toilet',   icon: Bath,          group: 'furniture' },
];

const ToolPanel = () => {
  const { activeTool, setActiveTool, undo, redo, canUndo, canRedo,
    stageScale, setStageScale, setStagePos, showGrid, toggleGrid } = usePlanStore();

  const basicTools  = tools.filter(t => t.group === 'basic');
  const furniTools  = tools.filter(t => t.group === 'furniture');

  const resetView = () => { setStageScale(1); setStagePos({ x: 0, y: 0 }); };

  return (
    <aside className="w-20 flex flex-col items-center gap-2 py-4 px-2 glass transition-colors-dark transition-colors border-r border-gray-200 dark:border-white/5 h-full overflow-y-auto">

      {/* Basic Tools */}
      <div className="text-[10px] text-gray-600 uppercase tracking-widest mb-1 w-full text-center">Tools</div>
      {basicTools.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setActiveTool(id)}
          title={label}
          className={`tool-btn w-14 ${activeTool === id ? 'active' : ''}`}
        >
          <Icon className="w-5 h-5" />
          <span>{label}</span>
        </button>
      ))}

      <div className="w-10 h-px bg-white/10 my-1" />

      {/* Furniture Tools */}
      <div className="text-[10px] text-gray-600 uppercase tracking-widest mb-1 w-full text-center">Furniture</div>
      {furniTools.map(({ id, label, icon: Icon }) => (
        <button
          key={id}
          onClick={() => setActiveTool(id)}
          title={label}
          className={`tool-btn w-14 ${activeTool === id ? 'active' : ''}`}
        >
          <Icon className="w-5 h-5" />
          <span>{label}</span>
        </button>
      ))}

      <div className="w-10 h-px bg-white/10 my-1" />

      {/* Undo / Redo */}
      <div className="text-[10px] text-gray-600 uppercase tracking-widest mb-1 w-full text-center">Edit</div>
      <button
        onClick={undo}
        disabled={!canUndo()}
        title="Undo (Ctrl+Z)"
        className="tool-btn w-14 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <Undo2 className="w-5 h-5" />
        <span>Undo</span>
      </button>
      <button
        onClick={redo}
        disabled={!canRedo()}
        title="Redo (Ctrl+Y)"
        className="tool-btn w-14 disabled:opacity-30 disabled:cursor-not-allowed"
      >
        <Redo2 className="w-5 h-5" />
        <span>Redo</span>
      </button>

      <div className="w-10 h-px bg-white/10 my-1" />

      {/* Zoom */}
      <div className="text-[10px] text-gray-600 uppercase tracking-widest mb-1 w-full text-center">View</div>
      <button onClick={() => setStageScale(stageScale * 1.2)} title="Zoom In" className="tool-btn w-14">
        <ZoomIn className="w-5 h-5" /><span>In</span>
      </button>
      <button onClick={() => setStageScale(stageScale / 1.2)} title="Zoom Out" className="tool-btn w-14">
        <ZoomOut className="w-5 h-5" /><span>Out</span>
      </button>
      <button onClick={resetView} title="Reset View" className="tool-btn w-14">
        <RotateCcw className="w-4 h-4" /><span>Reset</span>
      </button>
      <button
        onClick={toggleGrid}
        title="Toggle Grid"
        className={`tool-btn w-14 ${showGrid ? 'active' : ''}`}
      >
        <Grid3x3 className="w-5 h-5" /><span>Grid</span>
      </button>

      {/* Zoom level indicator */}
      <div className="mt-2 text-[10px] text-gray-500 font-mono">
        {Math.round(stageScale * 100)}%
      </div>
    </aside>
  );
};

export default ToolPanel;

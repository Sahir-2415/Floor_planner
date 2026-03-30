import { create } from 'zustand';

const GRID_SIZE = 20; // pixels per grid unit

const usePlanStore = create((set, get) => ({
  // Current plan metadata
  planId: null,
  planName: 'Untitled Plan',

  // Canvas elements array
  elements: [],

  // Tool selection
  activeTool: 'select', // 'select' | 'room' | 'door' | 'window' | 'bed' | 'sofa' | 'table' | 'chair'
  selectedId: null,

  // Grid
  gridSize: GRID_SIZE,
  unit: 'ft', // 'ft' | 'm'
  showGrid: true,

  // Stage scale/position for zoom-pan
  stageScale: 1,
  stagePos: { x: 0, y: 0 },

  // Undo/redo
  history: [],
  historyIndex: -1,

  // Auto-save state
  isDirty: false,

  // ── Element Actions ──────────────────────────────────────────
  addElement: (element) => {
    const { elements, _pushHistory } = get();
    const newElements = [...elements, element];
    _pushHistory(newElements);
    set({ elements: newElements, isDirty: true });
  },

  updateElement: (id, updates) => {
    const { elements, _pushHistory } = get();
    const newElements = elements.map((el) =>
      el.id === id ? { ...el, ...updates } : el
    );
    _pushHistory(newElements);
    set({ elements: newElements, isDirty: true });
  },

  removeElement: (id) => {
    const { elements, _pushHistory } = get();
    const newElements = elements.filter((el) => el.id !== id);
    _pushHistory(newElements);
    set({ elements: newElements, selectedId: null, isDirty: true });
  },

  setElements: (elements) => {
    get()._pushHistory(elements);
    set({ elements, isDirty: true });
  },

  // ── Selection ────────────────────────────────────────────────
  selectElement: (id) => set({ selectedId: id }),
  clearSelection: () => set({ selectedId: null }),

  // ── Tool ─────────────────────────────────────────────────────
  setActiveTool: (tool) => set({ activeTool: tool, selectedId: null }),

  // ── Grid / Units ─────────────────────────────────────────────
  setUnit: (unit) => set({ unit }),
  toggleGrid: () => set((s) => ({ showGrid: !s.showGrid })),

  // ── Stage (zoom/pan) ─────────────────────────────────────────
  setStageScale: (scale) => set({ stageScale: Math.min(Math.max(scale, 0.2), 5) }),
  setStagePos: (pos) => set({ stagePos: pos }),

  // ── Plan metadata ─────────────────────────────────────────────
  setPlanId: (id) => set({ planId: id }),
  setPlanName: (name) => set({ planName: name }),
  setDirty: (isDirty) => set({ isDirty }),

  // ── Load a full layout into the store ────────────────────────
  loadLayout: (layout, id, name) => {
    set({
      elements: layout?.elements || [],
      unit: layout?.unit || 'ft',
      gridSize: layout?.gridSize || GRID_SIZE,
      planId: id || null,
      planName: name || 'Untitled Plan',
      history: [],
      historyIndex: -1,
      isDirty: false,
      selectedId: null,
      stageScale: 1,
      stagePos: { x: 0, y: 0 },
    });
  },

  // ── Reset for new plan ────────────────────────────────────────
  resetPlan: () => {
    set({
      planId: null,
      planName: 'Untitled Plan',
      elements: [],
      selectedId: null,
      history: [],
      historyIndex: -1,
      isDirty: false,
      stageScale: 1,
      stagePos: { x: 0, y: 0 },
    });
  },

  // ── Undo/Redo ────────────────────────────────────────────────
  _pushHistory: (elements) => {
    const { history, historyIndex } = get();
    // Truncate redo history when a new action is taken
    const newHistory = [...history.slice(0, historyIndex + 1), elements];
    set({ history: newHistory, historyIndex: newHistory.length - 1 });
  },

  undo: () => {
    const { history, historyIndex } = get();
    if (historyIndex <= 0) return;
    const newIndex = historyIndex - 1;
    set({ elements: history[newIndex], historyIndex: newIndex, isDirty: true });
  },

  redo: () => {
    const { history, historyIndex } = get();
    if (historyIndex >= history.length - 1) return;
    const newIndex = historyIndex + 1;
    set({ elements: history[newIndex], historyIndex: newIndex, isDirty: true });
  },

  canUndo: () => get().historyIndex > 0,
  canRedo: () => get().historyIndex < get().history.length - 1,

  // ── Serialise layout for saving ──────────────────────────────
  getLayout: () => {
    const { elements, gridSize, unit } = get();
    return { elements, gridSize, unit };
  },
}));

export default usePlanStore;

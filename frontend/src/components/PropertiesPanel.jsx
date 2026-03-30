import { Trash2, X } from 'lucide-react';
import usePlanStore from '../store/usePlanStore';

const COLOR_PRESETS = [
  '#1e3a5f','#1a3a2e','#3a2a1a','#1a2a3a','#2a1a3a',
  '#2563eb','#7c3aed','#059669','#d97706','#dc2626',
  '#374151','#0891b2','#be185d','#65a30d','#ea580c',
];

const PropertiesPanel = () => {
  const { elements, selectedId, updateElement, removeElement, clearSelection, unit } = usePlanStore();

  const el = elements.find(e => e.id === selectedId);
  if (!el) return (
    <aside className="w-56 glass transition-colors-dark transition-colors border-l border-gray-200 dark:border-white/5 p-4 flex flex-col items-center justify-center text-center">
      <div className="text-gray-600 text-sm">Select an element<br/>to edit its properties</div>
    </aside>
  );

  // Convert pixels → real-world units (grid=20px = 1 unit)
  const PX_PER_UNIT = 20;
  const toUnit = (px) => (px / PX_PER_UNIT).toFixed(1);
  const toPx  = (u)  => Math.round(parseFloat(u) * PX_PER_UNIT);

  const handleChange = (field, value) => updateElement(el.id, { [field]: value });

  return (
    <aside className="w-56 flex flex-col glass transition-colors-dark transition-colors border-l border-gray-200 dark:border-white/5 h-full overflow-y-auto">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200 dark:border-white/5">
        <span className="text-xs font-semibold text-gray-600 dark:text-gray-300 uppercase tracking-wider">Properties</span>
        <button onClick={clearSelection} className="text-gray-500 hover:text-gray-900 dark:text-white transition-colors">
          <X className="w-4 h-4" />
        </button>
      </div>

      <div className="p-4 space-y-4 flex-1">
        {/* Label */}
        <div>
          <label className="block text-xs text-gray-500 mb-1.5">Label</label>
          <input
            type="text"
            value={el.label || ''}
            onChange={(e) => handleChange('label', e.target.value)}
            className="input text-sm py-2"
            placeholder="Room name..."
          />
        </div>

        {/* Dimensions */}
        <div>
          <label className="block text-xs text-gray-500 mb-1.5">
            Size ({unit})
          </label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[10px] text-gray-600">Width</span>
              <input
                type="number"
                value={toUnit(el.width)}
                min={1}
                onChange={(e) => handleChange('width', toPx(e.target.value))}
                className="input text-sm py-1.5 mt-1"
              />
            </div>
            <div>
              <span className="text-[10px] text-gray-600">Height</span>
              <input
                type="number"
                value={toUnit(el.height)}
                min={1}
                onChange={(e) => handleChange('height', toPx(e.target.value))}
                className="input text-sm py-1.5 mt-1"
              />
            </div>
          </div>
          <p className="text-[10px] text-gray-600 mt-1">
            Area: {(toUnit(el.width) * toUnit(el.height)).toFixed(1)} sq {unit}
          </p>
        </div>

        {/* Position */}
        <div>
          <label className="block text-xs text-gray-500 mb-1.5">Position ({unit})</label>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-[10px] text-gray-600">X</span>
              <input
                type="number"
                value={toUnit(el.x)}
                onChange={(e) => handleChange('x', toPx(e.target.value))}
                className="input text-sm py-1.5 mt-1"
              />
            </div>
            <div>
              <span className="text-[10px] text-gray-600">Y</span>
              <input
                type="number"
                value={toUnit(el.y)}
                onChange={(e) => handleChange('y', toPx(e.target.value))}
                className="input text-sm py-1.5 mt-1"
              />
            </div>
          </div>
        </div>

        {/* Color */}
        <div>
          <label className="block text-xs text-gray-500 mb-1.5">Color</label>
          <div className="grid grid-cols-5 gap-1.5 mb-2">
            {COLOR_PRESETS.map((color) => (
              <button
                key={color}
                onClick={() => handleChange('fill', color)}
                title={color}
                className={`w-8 h-8 rounded-lg border-2 transition-all duration-150 hover:scale-110 ${
                  el.fill === color ? 'border-white scale-110' : 'border-transparent'
                }`}
                style={{ backgroundColor: color }}
              />
            ))}
          </div>
          <input
            type="color"
            value={el.fill || '#1e3a5f'}
            onChange={(e) => handleChange('fill', e.target.value)}
            className="w-full h-8 rounded-lg cursor-pointer bg-transparent border border-gray-300 dark:border-white/10"
          />
        </div>

        {/* Type badge */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-gray-500">Type:</span>
          <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-blue-500/10 border border-blue-500/20 text-blue-400 capitalize">
            {el.subType || el.type}
          </span>
        </div>
      </div>

      {/* Delete */}
      <div className="p-4 border-t border-gray-200 dark:border-white/5">
        <button
          onClick={() => removeElement(el.id)}
          className="btn-danger w-full justify-center text-sm"
        >
          <Trash2 className="w-4 h-4" /> Delete Element
        </button>
      </div>
    </aside>
  );
};

export default PropertiesPanel;

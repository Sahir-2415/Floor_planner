import { useNavigate } from 'react-router-dom';
import { Edit2, Trash2, Copy, Calendar, Layers } from 'lucide-react';

const FloorCard = ({ plan, onDelete, onDuplicate }) => {
  const navigate = useNavigate();

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short', day: 'numeric', year: 'numeric',
    });
  };

  return (
    <div className="group glass transition-colors rounded-2xl overflow-hidden hover:border-blue-500/30 transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-blue-500/10">
      {/* Thumbnail */}
      <div className="relative h-40 bg-gray-100 dark:bg-dark-700 overflow-hidden">
        {plan.thumbnail ? (
          <img
            src={plan.thumbnail}
            alt={plan.name}
            className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity duration-300"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center gap-2">
            <Layers className="w-10 h-10 text-gray-600" />
            <span className="text-xs text-gray-600">No Preview</span>
          </div>
        )}
        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900/80 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-end justify-center pb-3">
          <button
            onClick={() => navigate(`/editor/${plan._id}`)}
            className="btn-primary text-sm px-4 py-2"
          >
            <Edit2 className="w-4 h-4" /> Open Editor
          </button>
        </div>
      </div>

      {/* Card body */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-900 dark:text-white text-base truncate mb-1">{plan.name}</h3>
        <div className="flex items-center gap-1.5 text-xs text-gray-500 mb-4">
          <Calendar className="w-3 h-3" />
          <span>{formatDate(plan.updatedAt)}</span>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => navigate(`/editor/${plan._id}`)}
            className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg text-xs font-medium
              bg-blue-500/10 border border-blue-500/20 text-blue-400
              hover:bg-blue-500/20 hover:border-blue-500/40 transition-all duration-200"
          >
            <Edit2 className="w-3.5 h-3.5" /> Edit
          </button>
          <button
            onClick={() => onDuplicate(plan._id)}
            title="Duplicate"
            className="p-2 rounded-lg text-gray-500 hover:text-purple-400 hover:bg-purple-500/10 transition-all duration-200"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button
            onClick={() => onDelete(plan._id)}
            title="Delete"
            className="p-2 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-all duration-200"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default FloorCard;

import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Crown, Layers, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { getFloors, deleteFloor, duplicateFloor } from '../api/floorsAPI';
import useAuthStore from '../store/useAuthStore';
import usePlanStore from '../store/usePlanStore';
import FloorCard from '../components/FloorCard';

const PLAN_LIMITS = { free: 3, pro: 8 };

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const { resetPlan } = usePlanStore();
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);

  const limit = PLAN_LIMITS[user?.subscription] || 3;
  const atLimit = plans.length >= limit;

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    setLoading(true);
    try {
      const { data } = await getFloors();
      setPlans(data);
    } catch {
      toast.error('Failed to load plans');
    } finally {
      setLoading(false);
    }
  };

  const handleNew = () => {
    if (atLimit) {
      toast.error(`Plan limit reached (${limit}). ${user?.subscription === 'free' ? 'Upgrade to Pro for more!' : ''}`);
      if (user?.subscription === 'free') navigate('/subscription');
      return;
    }
    resetPlan();
    navigate('/editor/new');
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this floor plan?')) return;
    try {
      await deleteFloor(id);
      setPlans(plans.filter(p => p._id !== id));
      toast.success('Plan deleted');
    } catch {
      toast.error('Failed to delete');
    }
  };

  const handleDuplicate = async (id) => {
    if (atLimit) {
      toast.error('Plan limit reached. Upgrade to Pro!');
      navigate('/subscription');
      return;
    }
    try {
      const { data } = await duplicateFloor(id);
      setPlans([data, ...plans]);
      toast.success('Plan duplicated!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to duplicate');
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900 pt-24 px-4 pb-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-10">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-1">My Floor Plans</h1>
            <p className="text-gray-500 text-sm">
              {plans.length} / {limit} plans used
              {user?.subscription === 'pro' && (
                <span className="ml-2 inline-flex items-center gap-1 text-yellow-400">
                  <Crown className="w-3.5 h-3.5" /> Pro
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-3">
            {user?.subscription === 'free' && (
              <button
                onClick={() => navigate('/subscription')}
                className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                  bg-yellow-500/10 border border-yellow-500/30 text-yellow-400
                  hover:bg-yellow-500/20 transition-all duration-200"
              >
                <Crown className="w-4 h-4" /> Upgrade to Pro
              </button>
            )}
            <button
              onClick={handleNew}
              disabled={atLimit}
              className={`btn-primary ${atLimit ? 'opacity-60 cursor-not-allowed' : ''}`}
            >
              <Plus className="w-5 h-5" /> New Plan
            </button>
          </div>
        </div>

        {/* Limit warning */}
        {atLimit && user?.subscription === 'free' && (
          <div className="flex items-center gap-3 p-4 rounded-xl bg-yellow-500/5 border border-yellow-500/20 mb-8">
            <AlertCircle className="w-5 h-5 text-yellow-400 flex-shrink-0" />
            <p className="text-sm text-gray-600 dark:text-gray-300">
              You've reached the free plan limit of <strong className="text-yellow-400">{limit} plans</strong>.{' '}
              <button onClick={() => navigate('/subscription')} className="text-blue-400 hover:underline">
                Upgrade to Pro
              </button>{' '}
              to create up to 8 plans.
            </p>
          </div>
        )}

        {/* Plan usage bar */}
        <div className="mb-10">
          <div className="flex justify-between text-xs text-gray-500 mb-1.5">
            <span>Storage used</span>
            <span>{plans.length} / {limit}</span>
          </div>
          <div className="h-1.5 bg-gray-100 dark:bg-dark-700 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                atLimit ? 'bg-red-500' : plans.length / limit > 0.6 ? 'bg-yellow-500' : 'bg-blue-500'
              }`}
              style={{ width: `${(plans.length / limit) * 100}%` }}
            />
          </div>
        </div>

        {/* Plans grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="glass transition-colors rounded-2xl h-64 animate-pulse">
                <div className="h-40 bg-gray-100 dark:bg-dark-700 rounded-t-2xl" />
                <div className="p-4 space-y-2">
                  <div className="h-3 bg-gray-100 dark:bg-dark-700 rounded w-3/4" />
                  <div className="h-2 bg-gray-100 dark:bg-dark-700 rounded w-1/2" />
                </div>
              </div>
            ))}
          </div>
        ) : plans.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-5">
            <div className="w-20 h-20 rounded-2xl bg-gray-100 dark:bg-dark-700 flex items-center justify-center">
              <Layers className="w-10 h-10 text-gray-600" />
            </div>
            <div className="text-center">
              <h3 className="text-xl font-semibold text-gray-600 dark:text-gray-300 mb-2">No plans yet</h3>
              <p className="text-gray-500 text-sm">Create your first floor plan to get started</p>
            </div>
            <button onClick={handleNew} className="btn-primary">
              <Plus className="w-5 h-5" /> Create First Plan
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 animate-fade-in">
            {plans.map((plan) => (
              <FloorCard
                key={plan._id}
                plan={plan}
                onDelete={handleDelete}
                onDuplicate={handleDuplicate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;

import { useNavigate } from 'react-router-dom';
import { ArrowRight, Layers, Zap, Shield, Download, ChevronRight} from 'lucide-react';
import presets from '../data/presets';
import usePlanStore from '../store/usePlanStore';
import useAuthStore from '../store/useAuthStore';

const Home = () => {
  const navigate = useNavigate();
  const { loadLayout } = usePlanStore();
  const { isAuthenticated } = useAuthStore();

  const handlePresetClick = (preset) => {
    loadLayout(preset.layout, null, preset.name);
    navigate('/editor/new');
  };

  const features = [
    { icon: Layers, title: 'Canvas Editor', desc: 'Drag, resize and arrange rooms on a precise grid canvas.' },
    { icon: Zap, title: 'Preset Layouts', desc: 'Start from 6 professionally designed floor plan templates.' },
    { icon: Download, title: 'Export Anywhere', desc: 'Download your design as PNG or PDF in one click.' },
    { icon: Shield, title: 'Cloud Saved', desc: 'All your plans are securely stored and accessible anywhere.' },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900">
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
        {/* Animated gradient orbs */}
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl animate-pulse-slow" style={{ animationDelay: '1.5s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-600/5 rounded-full blur-3xl" />

        <div className="relative z-10 text-center max-w-5xl mx-auto px-4 animate-slide-up">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass transition-colors border border-blue-500/30 text-blue-400 text-sm font-medium mb-8">
            <span className="w-2 h-2 rounded-full bg-blue-400 animate-ping" />
            Professional 2D Floor Planning
          </div>

          <h1 className="text-5xl sm:text-7xl font-black mb-6 leading-tight tracking-tight">
            Design Your
            <span className="block gradient-text">Dream Space</span>
          </h1>

          <p className="text-lg sm:text-xl text-gray-500 dark:text-gray-400 mb-10 max-w-2xl mx-auto leading-relaxed">
            A powerful floor planner with drag-and-drop rooms, preset layouts,
            cloud saving and one-click export. Built for everyone.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => {
                if (isAuthenticated) navigate('/editor/new');
                else navigate('/signup');
              }}
              className="btn-primary text-base px-8 py-4 group"
            >
              Start Designing
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
            {isAuthenticated && (
              <button
                onClick={() => navigate('/dashboard')}
                className="btn-secondary text-base px-8 py-4"
              >
                My Plans <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Stats */}
          <div className="flex items-center justify-center gap-8 mt-16">
            {[['6+', 'Preset Layouts'], ['∞', 'Customization'], ['1-click', 'Export']].map(([stat, label]) => (
              <div key={label} className="text-center">
                <div className="text-2xl font-bold gradient-text">{stat}</div>
                <div className="text-xs text-gray-500 mt-1">{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2">
            <div className="w-1.5 h-3 bg-blue-400 rounded-full animate-pulse" />
          </div>
        </div>
      </section>

      {/* ── Features ─────────────────────────────────────────── */}
      <section className="py-24 px-4 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Everything You Need
          </h2>
          <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Professional tools made simple. Design, save, and share floor plans without the complexity.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="card group hover:scale-105 transition-all duration-300">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 border border-blue-500/20 flex items-center justify-center mb-4 group-hover:border-blue-500/50 transition-all duration-300">
                <Icon className="w-6 h-6 text-blue-400" />
              </div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">{title}</h3>
              <p className="text-sm text-gray-500 leading-relaxed">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Preset Layouts ───────────────────────────────────── */}
      <section className="py-24 px-4 bg-white dark:bg-dark-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Start with a Preset
            </h2>
            <p className="text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
              Choose from 6 professionally designed layouts and customise to match your vision.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {presets.map((preset) => (
              <button
                key={preset.id}
                onClick={() => handlePresetClick(preset)}
                className="group text-left glass transition-colors rounded-2xl p-6 hover:border-blue-500/40 hover:scale-[1.02] transition-all duration-300 hover:shadow-xl hover:shadow-blue-500/10"
              >
                {/* Icon + area */}
                <div className="flex items-start justify-between mb-4">
                  <span className="text-4xl">{preset.icon}</span>
                  <div className="text-right">
                    <span className="block text-xs text-gray-500">{preset.area}</span>
                    <span className="block text-xs text-blue-400 mt-0.5">{preset.rooms} rooms</span>
                  </div>
                </div>

                {/* Mini layout preview */}
                <div className="relative h-28 bg-gray-100 dark:bg-dark-700 rounded-xl mb-4 overflow-hidden">
                  <svg viewBox="0 0 580 400" className="w-full h-full opacity-70 group-hover:opacity-100 transition-opacity">
                    {preset.layout.elements
                      .filter(e => e.type === 'room')
                      .map(e => (
                        <rect
                          key={e.id}
                          x={e.x * 0.85}
                          y={e.y * 0.7}
                          width={e.width * 0.85}
                          height={e.height * 0.7}
                          fill={e.fill}
                          stroke="#3b82f6"
                          strokeWidth="1.5"
                          rx="3"
                        />
                      ))}
                  </svg>
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent" />
                  <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span className="text-xs text-blue-400 font-medium flex items-center gap-1">
                      Open <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>

                <h3 className="font-semibold text-gray-900 dark:text-white text-base mb-1 group-hover:text-blue-300 transition-colors">
                  {preset.name}
                </h3>
                <p className="text-xs text-gray-500 leading-relaxed">{preset.description}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA Section ──────────────────────────────────────── */}
      <section className="py-24 px-4">
        <div className="max-w-3xl mx-auto text-center">
          <div className="glass transition-colors rounded-3xl p-12 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-blue-600/10 to-purple-600/10" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white mb-4">
                Ready to start designing?
              </h2>
              <p className="text-gray-500 dark:text-gray-400 mb-8">
                Join thousands of designers and architects using FloorPlanner to bring their spaces to life.
              </p>
              <button
                onClick={() => navigate(isAuthenticated ? '/editor/new' : '/signup')}
                className="btn-primary text-lg px-10 py-4"
              >
                {isAuthenticated ? 'New Floor Plan' : 'Get Started Free'}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-white/5 py-8 px-4 text-center">
        <p className="text-gray-600 text-sm">
          © {new Date().getFullYear()} FloorPlanner. Built with ❤️ using the MERN Stack.
        </p>
      </footer>
    </div>
  );
};

export default Home;

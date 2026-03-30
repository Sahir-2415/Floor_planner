import { useNavigate } from 'react-router-dom';
import { Crown, Check, Zap, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { upgradeSubscription } from '../api/authAPI';
import useAuthStore from '../store/useAuthStore';

const Subscription = () => {
  const navigate = useNavigate();
  const { user, updateUser } = useAuthStore();
  const isPro = user?.subscription === 'pro';

  const handleUpgrade = async () => {
    try {
      await upgradeSubscription();
      updateUser({ subscription: 'pro' });
      toast.success('🎉 Upgraded to Pro! Enjoy up to 8 floor plans.');
      navigate('/dashboard');
    } catch {
      toast.error('Upgrade failed. Please try again.');
    }
  };

  const plans = [
    {
      id: 'free',
      name: 'Free',
      price: '$0',
      period: 'forever',
      color: 'from-gray-600/20 to-gray-700/20',
      border: 'border-gray-300 dark:border-white/10',
      features: [
        'Up to 3 floor plans',
        '6 preset layouts',
        'PNG & PDF export',
        'Canvas editor',
        'Drag & drop rooms',
      ],
      missing: ['Auto-save', 'Priority support', 'Advanced furniture'],
      cta: isPro ? 'Current: Free' : (user ? 'Current Plan' : 'Get Started'),
      ctaAction: () => !user && navigate('/signup'),
      disabled: !isPro ? true : false,
    },
    {
      id: 'pro',
      name: 'Pro',
      price: '$9',
      period: 'per month',
      color: 'from-blue-600/20 to-purple-600/20',
      border: 'border-blue-500/40',
      badge: '⚡ Most Popular',
      features: [
        'Up to 8 floor plans',
        '6 preset layouts',
        'PNG & PDF export',
        'Canvas editor',
        'Drag & drop rooms',
        'Auto-save',
        'Priority support',
        'Advanced furniture',
      ],
      missing: [],
      cta: isPro ? '✓ Current Plan' : 'Upgrade to Pro',
      ctaAction: handleUpgrade,
      disabled: isPro,
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-dark-900 pt-24 pb-16 px-4">
      {/* Background */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-slide-up">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass transition-colors border border-yellow-500/30 text-yellow-400 text-sm font-medium mb-6">
            <Crown className="w-4 h-4" /> Subscription Plans
          </div>
          <h1 className="text-4xl sm:text-5xl font-black text-gray-900 dark:text-white mb-4">
            Simple, Transparent Pricing
          </h1>
          <p className="text-gray-500 dark:text-gray-400 text-lg max-w-xl mx-auto">
            Start for free. Upgrade when you need more floor plans and advanced features.
          </p>
        </div>

        {/* Plans */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className={`relative glass transition-colors rounded-3xl p-8 border-2 ${plan.border} transition-all duration-300
                ${plan.id === 'pro' ? 'scale-105 shadow-2xl shadow-blue-500/20' : 'hover:scale-[1.02]'}`}
            >
              {/* Gradient bg */}
              <div className={`absolute inset-0 rounded-3xl bg-gradient-to-br ${plan.color} opacity-50`} />

              <div className="relative z-10">
                {plan.badge && (
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/20 border border-blue-500/30 text-blue-400 text-xs font-bold mb-4">
                    <Zap className="w-3 h-3" /> {plan.badge}
                  </div>
                )}

                <div className="flex items-end gap-1 mb-6">
                  <span className="text-4xl font-black text-gray-900 dark:text-white">{plan.price}</span>
                  <span className="text-gray-500 dark:text-gray-400 text-sm mb-1.5">/{plan.period}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">{plan.name}</h3>
                <p className="text-gray-500 text-sm mb-6">
                  {plan.id === 'free' ? 'Perfect for getting started' : 'For power users & professionals'}
                </p>

                {/* Features */}
                <ul className="space-y-3 mb-8">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600 dark:text-gray-300">
                      <Check className="w-4 h-4 text-green-400 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                  {plan.missing.map((f) => (
                    <li key={f} className="flex items-center gap-2.5 text-sm text-gray-600 line-through">
                      <Check className="w-4 h-4 text-gray-700 flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>

                <button
                  onClick={plan.ctaAction}
                  disabled={plan.disabled}
                  className={`w-full py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all duration-300
                    ${plan.id === 'pro' && !isPro
                      ? 'btn-primary text-base'
                      : 'border border-gray-300 dark:border-white/10 text-gray-500 dark:text-gray-400 cursor-default'
                    }`}
                >
                  {plan.cta}
                  {plan.id === 'pro' && !isPro && <ArrowRight className="w-4 h-4" />}
                </button>

                {plan.id === 'pro' && !isPro && (
                  <p className="text-center text-xs text-gray-600 mt-3">
                    Mock upgrade — no real payment required
                  </p>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-20 text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">Frequently Asked Questions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left max-w-3xl mx-auto">
            {[
              ['Can I upgrade later?', 'Yes! You can upgrade from Free to Pro at any time from this page.'],
              ['What happens to my plans if I downgrade?', 'Your plans are never deleted. You just cannot create new ones above the limit.'],
              ['Is there a trial?', 'The Free plan is permanently free with no time limit.'],
              ['Can I cancel anytime?', 'Yes, this is a monthly plan with no contracts or commitments.'],
            ].map(([q, a]) => (
              <div key={q} className="glass transition-colors rounded-xl p-5">
                <h4 className="font-semibold text-gray-900 dark:text-white text-sm mb-2">{q}</h4>
                <p className="text-gray-500 text-sm">{a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Subscription;

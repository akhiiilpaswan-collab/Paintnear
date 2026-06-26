import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const PLANS = [
  {
    name: 'Customer',
    price: 'Free',
    period: '',
    description: 'For homeowners looking to hire professional painters in India.',
    features: [
      'Post painting requirements',
      'Receive unlimited quotes',
      'View painter portfolios',
      'Real-time job tracking',
      'Basic support',
    ],
    notIncluded: ['Premium support', 'Dedicated project manager'],
    buttonText: 'Sign Up Free',
    buttonPath: '/register',
    popular: false,
  },
  {
    name: 'Pro Contractor',
    price: '₹1,999',
    period: '/month',
    description: 'For professional painting contractors to manage labour and get leads.',
    features: [
      'Unlimited job leads across India',
      'Priority profile ranking',
      'Labour force attendance tracking',
      'Analytics & invoice dashboard',
      'Verified Pro Contractor badge',
      'Direct messaging with clients',
    ],
    notIncluded: [],
    buttonText: 'Start Free Trial',
    buttonPath: '/register',
    popular: true,
  }
];

export default function Pricing() {
  return (
    <div className="flex-grow bg-slate-50 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl lg:text-5xl font-display font-bold text-slate-900 mb-6">
              Simple, transparent <span className="text-orange-500">pricing</span>
            </h1>
            <p className="text-lg text-slate-600">
              Whether you are looking to paint your home or grow your painting business, we have the right plan for you.
            </p>
          </motion.div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {PLANS.map((plan, index) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`relative bg-white rounded-3xl p-8 border ${
                plan.popular ? 'border-orange-500 shadow-xl shadow-orange-500/10' : 'border-slate-200 shadow-sm'
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-orange-500 text-white text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-full">
                    Most Popular
                  </span>
                </div>
              )}
              
              <div className="mb-8 text-center">
                <h3 className="text-2xl font-bold text-slate-900 mb-2">{plan.name}</h3>
                <p className="text-slate-500 text-sm mb-6 h-10">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-5xl font-display font-bold text-slate-900">{plan.price}</span>
                  <span className="text-slate-500 font-medium">{plan.period}</span>
                </div>
              </div>
              
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 shrink-0 mt-0.5" />
                    <span className="text-slate-700">{feature}</span>
                  </li>
                ))}
                {plan.notIncluded.map((feature) => (
                  <li key={feature} className="flex items-start gap-3 opacity-50">
                    <X className="w-5 h-5 text-slate-400 shrink-0 mt-0.5" />
                    <span className="text-slate-500">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Link
                to={plan.buttonPath}
                className={`block w-full py-4 px-6 rounded-xl text-center font-bold transition-all ${
                  plan.popular 
                    ? 'bg-orange-500 hover:bg-orange-600 text-white shadow-lg shadow-orange-500/30' 
                    : 'bg-slate-100 hover:bg-slate-200 text-slate-900'
                }`}
              >
                {plan.buttonText}
              </Link>
            </motion.div>
          ))}
        </div>
        
      </div>
    </div>
  );
}

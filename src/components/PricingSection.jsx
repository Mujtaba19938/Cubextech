import { motion } from 'framer-motion';

const pricingPlans = [
  {
    name: 'Basic',
    price: 29,
    period: 'month',
    description: 'Perfect for individuals and small teams starting with intelligent digital experiences.',
    features: [
      'Core platform access',
      'Basic analytics',
      'Standard performance',
      'Email support',
    ],
    featured: false,
    cta: 'Get Started',
  },
  {
    name: 'Pro',
    price: 79,
    period: 'month',
    description: 'Our most popular plan — advanced intelligence and enhanced performance.',
    features: [
      'Everything in Basic',
      'Priority performance layer',
      'AI-enhanced workflows',
      'Advanced analytics',
      'Priority support',
    ],
    featured: true,
    cta: 'Get Started',
  },
  {
    name: 'Ultra',
    price: 149,
    period: 'month',
    description: 'For enterprises who demand maximum intelligence, scalability, and reliability.',
    features: [
      'Everything in Pro',
      'Enterprise-grade security',
      'Machine-learning optimization',
      'Dedicated success manager',
      '24/7 priority support',
    ],
    featured: false,
    cta: 'Contact Sales',
  },
];

const PricingSection = () => {
  return (
    <section 
      id="pricing" 
      className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 pt-32 pb-32 scroll-mt-20"
      style={{ scrollMarginTop: '80px' }}
    >
      <motion.div 
        className="text-center mb-20"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tight text-center">
          Simple, Powerful Pricing Built for Growth.
        </h2>
        <p className="text-white/70 text-lg max-w-2xl mx-auto mt-4 text-center">
          Choose the plan that fits your vision — engineered with performance, security, and intelligence at the core.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mt-20">
        {pricingPlans.map((plan, index) => (
          <motion.div
            key={plan.name}
            className={`relative ${
              plan.featured ? 'md:-mt-6' : ''
            }`}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.1 }}
          >
            {plan.featured && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 z-20">
                <span className="px-4 py-1.5 text-sm font-medium bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full shadow-lg">
                  Most Popular
                </span>
              </div>
            )}
            <motion.div
              className={`h-full flex flex-col bg-white/5 backdrop-blur-xl border rounded-3xl overflow-hidden transition-all duration-300 ease-[cubic-bezier(.4,0,.2,1)] ${
                plan.featured
                  ? 'border-transparent bg-gradient-to-br from-blue-500/10 via-purple-500/10 to-pink-500/10 relative'
                  : 'border-white/10'
              }`}
              whileHover={{
                scale: 1.03,
                rotateX: 3,
                rotateY: -3,
                boxShadow: '0 0 30px rgba(147, 51, 234, 0.4)',
              }}
              // Removed breathing animation
            >
              {plan.featured && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-pink-500/20 rounded-3xl -z-10" />
              )}
              <div className="p-8">
                <div className="flex items-center gap-2 mb-2">
                  <h3 className="text-2xl font-bold text-white">{plan.name}</h3>
                  {plan.featured && (
                    <span className="text-yellow-400">🔥</span>
                  )}
                </div>
                <div className="flex items-baseline mb-6">
                  <span className="text-4xl font-bold text-white">${plan.price}</span>
                  <span className="ml-2 text-gray-400">/ {plan.period}</span>
                </div>
                <p className="text-gray-300 mb-6">{plan.description}</p>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center">
                      <svg
                        className="h-5 w-5 text-green-400 mr-2"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M5 13l4 4L19 7"
                        />
                      </svg>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
                <motion.button
                  className={`w-full py-3 px-6 rounded-full font-medium text-white ${
                    plan.featured
                      ? 'bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500'
                      : 'bg-white/10 hover:bg-white/20'
                  } transition-all duration-300`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {plan.cta}
                </motion.button>
              </div>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default PricingSection;

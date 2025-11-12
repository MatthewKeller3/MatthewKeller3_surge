import { Check, Zap, Shield, Rocket } from 'lucide-react';

export default function PricingSection4() {
  const plans = [
    {
      name: 'Starter',
      price: '$499',
      description: 'Perfect for small projects and initial smart contracts.',
      features: [
        'Basic smart contract audit',
        '1 blockchain network support',
        'Email support',
        'Documentation review',
      ],
      icon: Zap,
      buttonText: 'Get Started',
      popular: false,
    },
    {
      name: 'Pro',
      price: '$1,499',
      description: 'Ideal for growing dApps and complex integrations.',
      features: [
        'Comprehensive smart contract audit',
        'Multi-network support',
        'DeFi protocol integration',
        'Priority support',
        'Security recommendations',
      ],
      icon: Shield,
      buttonText: 'Go Pro',
      popular: true,
    },
    {
      name: 'Enterprise',
      price: 'Custom',
      description: 'Full-scale solutions for large blockchain projects.',
      features: [
        'End-to-end dApp development',
        'Custom blockchain solutions',
        '24/7 dedicated support',
        'Advanced security testing',
        'Team training included',
      ],
      icon: Rocket,
      buttonText: 'Contact Us',
      popular: false,
    },
  ];

  return (
    <section id="pricing" className="py-24 px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Pricing Plans
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Choose the perfect plan for your blockchain development needs.
            From audits to full dApp builds, I've got you covered.
          </p>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto mt-6"></div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-xl border hover:shadow-lg transition-all duration-300 ${
                plan.popular
                  ? 'border-violet-500/50 shadow-violet-500/20 hover:shadow-violet-500/30'
                  : 'border-violet-500/30 hover:border-violet-400/60'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-cyan-500 to-violet-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-6">
                <plan.icon className="w-12 h-12 text-violet-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="text-4xl font-bold text-white mb-2">{plan.price}</div>
                <p className="text-gray-400 text-sm">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center text-gray-300">
                    <Check className="w-5 h-5 text-green-400 mr-3 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 px-6 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 ${
                  plan.popular
                    ? 'bg-gradient-to-r from-cyan-500 to-violet-500 text-white hover:shadow-xl hover:shadow-violet-500/50'
                    : 'bg-slate-700 text-white hover:bg-violet-500/20 border border-violet-500/30'
                }`}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <p className="text-gray-400">
            Need a custom solution? <a href="#contact" className="text-violet-400 hover:text-violet-300 transition-colors">Contact me</a> for a quote.
          </p>
        </div>
      </div>
    </section>
  );
}

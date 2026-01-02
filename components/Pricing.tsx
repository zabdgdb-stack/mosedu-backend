
import React, { useState } from 'react';

interface PricingProps {
  onCtaClick: (plan: string, price: number, billingCycle: string) => void;
}

const Pricing: React.FC<PricingProps> = ({ onCtaClick }) => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');

  const plans = [
    {
      name: 'Starter',
      monthlyPrice: 49,
      yearlyPrice: 39,
      features: ['5,000 Monthly Visits', 'Global Proxy Pool', 'Standard Support', 'Basic Behavior Profiles'],
      cta: 'Start Free Trial',
      highlighted: false
    },
    {
      name: 'Pro',
      monthlyPrice: 99,
      yearlyPrice: 79,
      features: ['25,000 Monthly Visits', 'Geo-Targeting (City level)', 'Priority Support', 'Advanced Human Behavior', 'API Access'],
      cta: 'Grow Now',
      highlighted: true
    },
    {
      name: 'Agency',
      monthlyPrice: 299,
      yearlyPrice: 239,
      priceNote: '/mo',
      features: ['150,000 Monthly Visits', 'Unlimited Geo-Targeting', 'Dedicated Account Manager', 'Custom Behavioral Scripts', 'White-label Dashboard'],
      cta: 'Contact Sales',
      highlighted: false
    }
  ];

  return (
    <section className="py-24 bg-gray-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-10">
        <h2 className="text-4xl font-bold text-white mb-4">Transparent Pricing</h2>
        <p className="text-gray-400 mb-8">Scale your traffic without breaking the bank. Cancel anytime.</p>
        
        {/* Billing Toggle */}
        <div className="flex items-center justify-center space-x-4 mb-12">
          <span className={`text-sm font-bold ${billingCycle === 'monthly' ? 'text-white' : 'text-gray-500'}`}>Monthly</span>
          <button 
            onClick={() => setBillingCycle(billingCycle === 'monthly' ? 'yearly' : 'monthly')}
            className="w-14 h-7 bg-gray-800 rounded-full relative p-1 transition-colors border border-white/10"
          >
            <div className={`w-5 h-5 bg-purple-500 rounded-full transition-transform duration-300 transform ${billingCycle === 'yearly' ? 'translate-x-7' : 'translate-x-0'}`}></div>
          </button>
          <span className={`text-sm font-bold ${billingCycle === 'yearly' ? 'text-white' : 'text-gray-500'}`}>
            Yearly <span className="text-green-500 text-[10px] ml-1 uppercase bg-green-500/10 px-2 py-0.5 rounded-full">Save 20%</span>
          </span>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
        {plans.map((plan, idx) => {
          const currentPrice = billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
          return (
            <div 
              key={idx} 
              className={`relative rounded-3xl p-8 transition-all duration-300 hover:-translate-y-2 ${
                plan.highlighted 
                  ? 'bg-gradient-to-b from-gray-800 to-gray-900 border-2 border-purple-500 shadow-2xl shadow-purple-500/20' 
                  : 'glass border border-gray-800'
              }`}
            >
              {plan.highlighted && (
                <span className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-gradient-to-r from-purple-500 to-blue-600 text-white text-xs font-bold uppercase tracking-widest px-4 py-1.5 rounded-full">
                  Best Value
                </span>
              )}
              
              <div className="mb-8">
                <h3 className="text-xl font-bold text-white mb-2">{plan.name}</h3>
                <div className="flex items-baseline space-x-1">
                  <span className="text-4xl font-extrabold text-white">${currentPrice}</span>
                  <span className="text-gray-500">/mo</span>
                </div>
                {billingCycle === 'yearly' && (
                  <p className="text-[10px] text-purple-400 font-bold mt-2 uppercase">Billed annually (${currentPrice * 12})</p>
                )}
              </div>

              <ul className="space-y-4 mb-10">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start space-x-3 text-sm text-gray-300">
                    <i className="fa-solid fa-check text-green-500 mt-0.5"></i>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>

              <button 
                onClick={() => onCtaClick(plan.name, currentPrice, billingCycle)}
                className={`w-full py-3.5 rounded-xl font-bold transition-all ${
                  plan.highlighted 
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg' 
                    : 'bg-gray-800 text-white hover:bg-gray-700'
                }`}
              >
                {plan.cta}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Pricing;

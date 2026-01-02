
import React from 'react';

interface UseCasesProps {
  onLinkClick: (name: string) => void;
}

const UseCases: React.FC<UseCasesProps> = ({ onLinkClick }) => {
  const cases = [
    {
      title: "SEO Agencies",
      description: "Trigger click-through rate (CTR) signals for target keywords to leapfrog competitors on Google Page 1.",
      icon: "fa-magnifying-glass-chart",
      gradient: "from-blue-500/20 to-blue-600/5"
    },
    {
      title: "E-commerce Stores",
      description: "Increase 'Recently Viewed' and 'Popularity' rankings on Amazon or Shopify to boost natural organic placement.",
      icon: "fa-cart-shopping",
      gradient: "from-purple-500/20 to-purple-600/5"
    },
    {
      title: "Social Media Pro",
      description: "Generate consistent, high-retention views on video content to trigger viral recommendation algorithms.",
      icon: "fa-hashtag",
      gradient: "from-emerald-500/20 to-emerald-600/5"
    },
    {
      title: "Ad Arbitrage",
      description: "Warm up pixels and test landing page load performance under heavy, geo-specific concurrent user load.",
      icon: "fa-bullseye",
      gradient: "from-orange-500/20 to-orange-600/5"
    }
  ];

  return (
    <section className="py-24 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white mb-6">Built for Any Growth Strategy</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto font-medium">From boutique agencies to enterprise e-commerce, TrafficFlow AI scales with your ambitions.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {cases.map((useCase, idx) => (
            <div key={idx} className={`relative overflow-hidden group p-8 rounded-3xl border border-white/5 bg-gradient-to-br ${useCase.gradient} hover:border-white/20 transition-all duration-500`}>
              <div className="mb-6 w-12 h-12 rounded-2xl bg-gray-900 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                <i className={`fa-solid ${useCase.icon} text-xl text-white`}></i>
              </div>
              <h3 className="text-xl font-bold text-white mb-3 tracking-tight">{useCase.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed font-medium">
                {useCase.description}
              </p>
              
              <button 
                onClick={() => onLinkClick(useCase.title)}
                className="mt-6 flex items-center text-xs font-bold text-white/40 uppercase tracking-widest group-hover:text-purple-400 transition-colors outline-none"
              >
                Learn Strategy <i className="fa-solid fa-arrow-right ml-2 text-[10px]"></i>
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default UseCases;

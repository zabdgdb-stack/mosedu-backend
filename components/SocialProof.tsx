
import React from 'react';

const SocialProof: React.FC = () => {
  const logos = [
    { name: 'GrowthCo', icon: 'fa-rocket' },
    { name: 'SkyLine', icon: 'fa-cloud' },
    { name: 'DevFlow', icon: 'fa-code' },
    { name: 'Marketify', icon: 'fa-shop' },
    { name: 'ApexData', icon: 'fa-chart-pie' },
  ];

  return (
    <section className="py-12 border-y border-gray-800 bg-gray-900/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-semibold text-gray-500 uppercase tracking-widest mb-8">
          Trusted by 2,500+ Digital Agencies & SEO Pros
        </p>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 items-center opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0">
          {logos.map((logo, idx) => (
            <div key={idx} className="flex items-center justify-center space-x-2">
              <i className={`fa-solid ${logo.icon} text-2xl text-gray-400`}></i>
              <span className="text-xl font-bold tracking-tight text-gray-400">{logo.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SocialProof;

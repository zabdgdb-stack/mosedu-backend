
import React, { useEffect, useRef, useState } from 'react';

const HowItWorks: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const steps = [
    {
      icon: 'fa-sliders',
      title: '1. Configure',
      description: 'Set your target URLs, keywords, and geo-locations. Our system automatically picks the best proxies for your niche.',
      color: 'from-purple-500 to-indigo-500'
    },
    {
      icon: 'fa-bolt',
      title: '2. Activate',
      description: 'Deploy our proprietary AI bots that simulate human search patterns, scroll depths, and conversion behaviors.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: 'fa-chart-line',
      title: '3. Grow',
      description: 'Watch your organic rankings climb as search engines recognize your site as a high-engagement destination.',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  return (
    <section ref={sectionRef} className="py-24 bg-[#030712] overflow-hidden">
      <div className={`max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
        <h2 className="text-4xl font-bold text-white mb-4">Traffic Generation Simplified</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">Three simple steps to unlock massive growth. No technical expertise required.</p>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-12 relative">
        {/* Connection Line */}
        <div className={`hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-gray-800 to-transparent -translate-y-12 transition-opacity duration-1000 delay-500 ${isVisible ? 'opacity-100' : 'opacity-0'}`}></div>

        {steps.map((step, idx) => (
          <div 
            key={idx} 
            className={`relative z-10 group transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}
            style={{ transitionDelay: `${idx * 200}ms` }}
          >
            <div className={`w-20 h-20 mx-auto rounded-3xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-8 shadow-2xl group-hover:scale-110 transition-transform duration-300 shadow-current/20`}>
              <i className={`fa-solid ${step.icon} text-white text-3xl`}></i>
            </div>
            <h3 className="text-2xl font-bold text-white mb-4">{step.title}</h3>
            <p className="text-gray-400 leading-relaxed">{step.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default HowItWorks;


import React, { useEffect, useRef, useState } from 'react';

const Features: React.FC = () => {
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
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-24 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`text-center mb-20 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6">Built for <span className="text-gradient">Power Users</span></h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto font-medium">We use industrial-grade fingerprints and Gemini-tuned behavioral models to ensure every visit is indistinguishable from a real user.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px]">
          {/* Main Feature - Bento 1 */}
          <div className={`md:col-span-8 md:row-span-2 glass rounded-[40px] p-10 relative overflow-hidden group border border-white/5 transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="absolute -top-10 -right-10 p-8 opacity-5 group-hover:opacity-10 transition-all group-hover:scale-110">
                <i className="fa-solid fa-users-viewfinder text-[240px] text-purple-500"></i>
            </div>
            <div className="relative z-10 h-full flex flex-col justify-end">
              <div className="mb-6 w-16 h-16 bg-purple-500/10 rounded-2xl flex items-center justify-center border border-purple-500/20">
                <i className="fa-solid fa-brain text-2xl text-purple-400"></i>
              </div>
              <span className="text-purple-400 font-black uppercase tracking-[0.2em] text-[10px] mb-2">Exclusive Technology</span>
              <h3 className="text-4xl font-black text-white mb-4 tracking-tighter">Behavioral AI v4.0</h3>
              <p className="text-gray-400 text-lg max-w-md font-medium leading-relaxed">Our proprietary engine mimics complex human interactions including hovering, hesitation, and adaptive scroll patterns based on content length.</p>
            </div>
          </div>

          {/* Bento 2 - Geo */}
          <div className={`md:col-span-4 glass rounded-[40px] p-8 group flex flex-col justify-between border border-white/5 hover:border-blue-500/30 transition-all duration-1000 delay-100 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-20'}`}>
            <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-lg shadow-blue-500/0 group-hover:shadow-blue-500/20">
              <i className="fa-solid fa-earth-americas text-2xl"></i>
            </div>
            <div>
              <h4 className="text-2xl font-black text-white mb-2 tracking-tight">Geo-Precision</h4>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">Target any major city or ZIP code using our high-speed residential proxy network.</p>
            </div>
          </div>

          {/* Bento 3 - Security */}
          <div className={`md:col-span-4 glass rounded-[40px] p-8 group flex flex-col justify-between border border-white/5 hover:border-emerald-500/30 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center text-emerald-400 group-hover:bg-emerald-600 group-hover:text-white transition-all shadow-lg">
              <i className="fa-solid fa-shield-halved text-2xl"></i>
            </div>
            <div>
              <h4 className="text-2xl font-black text-white mb-2 tracking-tight">Evasion Mode</h4>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">Adaptive headers and TLS-fingerprinting to bypass Cloudflare, Datadome, and Akamai.</p>
            </div>
          </div>

          {/* Bento 4 - Speed */}
          <div className={`md:col-span-4 md:row-span-1 glass rounded-[40px] p-8 group flex flex-col justify-between border border-white/5 hover:border-yellow-500/30 transition-all duration-1000 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="w-14 h-14 bg-yellow-500/10 rounded-2xl flex items-center justify-center text-yellow-400 group-hover:bg-yellow-600 group-hover:text-white transition-all shadow-lg">
              <i className="fa-solid fa-bolt-lightning text-2xl"></i>
            </div>
            <div>
              <h4 className="text-2xl font-black text-white mb-2 tracking-tight">Instant Deployment</h4>
              <p className="text-gray-500 text-sm font-medium leading-relaxed">Scale from 0 to 10,000 concurrent visits in under 60 seconds with our global node network.</p>
            </div>
          </div>

          {/* Bento 5 - API */}
          <div className={`md:col-span-8 glass rounded-[40px] p-10 relative overflow-hidden group border border-white/5 hover:border-purple-500/30 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-20'}`}>
            <div className="absolute -right-10 -bottom-10 opacity-5 group-hover:opacity-10 transition-all group-hover:-translate-y-5">
              <i className="fa-solid fa-code text-[180px] text-blue-500"></i>
            </div>
            <div className="relative z-10 flex flex-col justify-center h-full">
              <h3 className="text-3xl font-black text-white mb-3 tracking-tighter">Developer-First API</h3>
              <p className="text-gray-500 text-lg max-w-lg font-medium leading-relaxed">Full programmatic control over traffic waves via our GraphQL API. Trigger campaigns based on real-time ranking drops or competitor activity.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;

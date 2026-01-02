
import React, { useState, useEffect } from 'react';

interface HeroProps {
  onCtaClick: () => void;
  onScrollTo: (id: string) => void;
}

const Hero: React.FC<HeroProps> = ({ onCtaClick, onScrollTo }) => {
  const [activeVisits, setActiveVisits] = useState(1420);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveVisits(prev => prev + Math.floor(Math.random() * 5) - 1);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const handleLearnMore = (e: React.MouseEvent) => {
    e.preventDefault();
    onScrollTo('how-it-works');
  };

  return (
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-purple-600/10 blur-[120px] rounded-full -z-10"></div>
      <div className="absolute top-20 right-0 w-[400px] h-[400px] bg-blue-600/10 blur-[100px] rounded-full -z-10 animate-pulse"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center space-x-3 bg-gray-900/80 border border-purple-500/20 rounded-full px-5 py-2 mb-8 glass">
          <div className="flex -space-x-2">
            {[1, 2, 3].map(i => (
              <img key={i} className="w-6 h-6 rounded-full border-2 border-gray-900" src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
            ))}
          </div>
          <p className="text-xs font-bold text-gray-300 uppercase tracking-tighter">
            <span className="text-purple-400">{activeVisits.toLocaleString()}</span> Active Bot Threads Deploying Now
          </p>
        </div>
        
        <h1 className="text-5xl lg:text-8xl font-black text-white mb-6 leading-[1.1] tracking-tighter">
          Organic Growth <br />
          <span className="text-gradient">On Autopilot</span>
        </h1>
        
        <p className="max-w-3xl mx-auto text-lg lg:text-xl text-gray-400 mb-10 leading-relaxed font-medium">
          Deploy human-equivalent search engine traffic that bypasses filters, scales rankings, and triggers marketplace algorithms. The industry standard for silent SEO dominance.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-6 mb-20">
          <button 
            onClick={onCtaClick}
            className="group relative bg-gradient-to-r from-purple-600 via-blue-600 to-indigo-600 px-10 py-5 rounded-full font-bold text-lg shadow-2xl shadow-purple-500/40 hover:shadow-purple-500/70 transition-all hover:scale-105"
          >
            Start Free Pilot Campaign
            <i className="fa-solid fa-bolt ml-3 group-hover:rotate-12 transition-transform"></i>
          </button>
          <button 
            onClick={handleLearnMore}
            className="px-8 py-5 text-gray-400 font-bold hover:text-white transition-colors border border-white/5 rounded-full glass hover:bg-white/5"
          >
            See Our Process
          </button>
        </div>

        {/* Dynamic Dashboard Visualization */}
        <div className="relative mx-auto max-w-5xl group perspective-1000">
          <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 to-blue-600 rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative rounded-2xl border border-white/10 overflow-hidden shadow-2xl bg-gray-900 transform group-hover:rotate-x-2 transition-transform duration-700">
            <div className="bg-gray-800/50 px-4 py-3 flex items-center justify-between border-b border-white/5">
                <div className="flex space-x-1.5">
                    <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
                    <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
                </div>
                <div className="text-[10px] text-gray-500 font-mono tracking-widest uppercase">Live System Monitor: node-72.trafficflow.ai</div>
                <div className="w-10"></div>
            </div>
            <img 
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=1200" 
              alt="Analytics Dashboard" 
              className="w-full h-auto opacity-70 group-hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;

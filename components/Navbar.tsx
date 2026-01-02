
import React, { useState } from 'react';

interface NavbarProps {
  onCtaClick: () => void;
  onScrollTo: (id: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onCtaClick, onScrollTo }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Process', id: 'how-it-works' },
    { name: 'Features', id: 'features' },
    { name: 'Use Cases', id: 'use-cases' },
    { name: 'Pricing', id: 'pricing' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleLinkClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onScrollTo(id);
    setIsOpen(false);
  };

  return (
    <nav className="fixed w-full z-50 glass top-0 border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div 
            className="flex items-center space-x-2 group cursor-pointer" 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          >
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 via-blue-600 to-emerald-400 rounded-lg flex items-center justify-center shadow-lg shadow-purple-500/20 group-hover:rotate-12 transition-transform">
              <i className="fa-solid fa-bolt-lightning text-white text-xl"></i>
            </div>
            <span className="text-2xl font-extrabold tracking-tighter text-white">TrafficFlow<span className="text-purple-500">AI</span></span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <button 
                key={link.name}
                onClick={(e) => handleLinkClick(e, link.id)}
                className="text-gray-400 hover:text-white transition-colors text-sm font-semibold tracking-wide outline-none"
              >
                {link.name}
              </button>
            ))}
            <button 
              onClick={onCtaClick}
              className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-2.5 rounded-full font-bold text-sm shadow-lg shadow-purple-500/20 hover:shadow-purple-500/50 transform hover:-translate-y-0.5 transition-all"
            >
              Get Started
            </button>
          </div>

          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-300 hover:text-white focus:outline-none">
              <i className={`fa-solid ${isOpen ? 'fa-xmark' : 'fa-bars-staggered'} text-2xl`}></i>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'} overflow-hidden glass border-t border-gray-800`}>
        <div className="px-4 pt-2 pb-6 space-y-4">
          {navLinks.map((link) => (
            <button 
              key={link.name}
              onClick={(e) => handleLinkClick(e, link.id)}
              className="block w-full text-left text-lg font-medium text-gray-300 hover:text-purple-400"
            >
              {link.name}
            </button>
          ))}
          <button 
            onClick={() => { setIsOpen(false); onCtaClick(); }}
            className="w-full bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3 rounded-xl font-bold text-white shadow-xl shadow-purple-500/30"
          >
            Start Growing Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

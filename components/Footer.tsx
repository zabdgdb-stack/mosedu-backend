
import React from 'react';

interface FooterProps {
  onFormSubmit: (e: React.FormEvent) => void;
  onLinkClick: (name: string) => void;
  onScrollTo: (id: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onFormSubmit, onLinkClick, onScrollTo }) => {
  return (
    <footer className="bg-[#030712] border-t border-gray-800 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        <div className="col-span-1 md:col-span-1">
          <div 
            className="flex items-center space-x-2 mb-6 cursor-pointer" 
            onClick={() => window.scrollTo({top: 0, behavior: 'smooth'})}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-blue-600 rounded flex items-center justify-center">
              <i className="fa-solid fa-bolt-lightning text-white"></i>
            </div>
            <span className="text-xl font-extrabold text-white">TrafficFlow<span className="text-purple-500">AI</span></span>
          </div>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            Pioneering the future of search engine growth through advanced behavioral AI and residential proxy automation.
          </p>
          <div className="flex space-x-4">
            <button onClick={() => onLinkClick('Twitter')} className="text-gray-600 hover:text-white transition-colors outline-none"><i className="fa-brands fa-twitter text-xl"></i></button>
            <button onClick={() => onLinkClick('Discord')} className="text-gray-600 hover:text-white transition-colors outline-none"><i className="fa-brands fa-discord text-xl"></i></button>
            <button onClick={() => onLinkClick('GitHub')} className="text-gray-600 hover:text-white transition-colors outline-none"><i className="fa-brands fa-github text-xl"></i></button>
          </div>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Product</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><button onClick={() => onScrollTo('features')} className="hover:text-purple-400 transition-colors outline-none text-left">Features</button></li>
            <li><button onClick={() => onScrollTo('pricing')} className="hover:text-purple-400 transition-colors outline-none text-left">Pricing</button></li>
            <li><button onClick={() => onLinkClick('API Documentation')} className="hover:text-purple-400 transition-colors outline-none text-left">API Docs</button></li>
            <li><button onClick={() => onLinkClick('Changelog')} className="hover:text-purple-400 transition-colors outline-none text-left">Changelog</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Company</h4>
          <ul className="space-y-4 text-sm text-gray-500">
            <li><button onClick={() => onLinkClick('About Us')} className="hover:text-purple-400 transition-colors outline-none text-left">About Us</button></li>
            <li><button onClick={() => onLinkClick('Privacy Policy')} className="hover:text-purple-400 transition-colors outline-none text-left">Privacy Policy</button></li>
            <li><button onClick={() => onLinkClick('Terms of Service')} className="hover:text-purple-400 transition-colors outline-none text-left">Terms of Service</button></li>
            <li><button onClick={() => onScrollTo('contact')} className="hover:text-purple-400 transition-colors outline-none text-left">Contact</button></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-bold mb-6">Join Our Growth Tips</h4>
          <p className="text-gray-500 text-xs mb-4">Get the latest SEO hacks and automation strategies delivered to your inbox.</p>
          <form onSubmit={onFormSubmit} className="flex space-x-2">
            <input 
              type="email" 
              placeholder="email@example.com" 
              required
              className="bg-gray-900 border border-gray-800 rounded-lg px-4 py-2 text-sm text-white focus:outline-none focus:border-purple-500 w-full" 
            />
            <button type="submit" className="bg-purple-600 px-4 py-2 rounded-lg text-white font-bold text-sm hover:bg-purple-500 transition-colors whitespace-nowrap">
              Join
            </button>
          </form>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-gray-900 pt-8 text-center text-gray-600 text-xs">
        <p>&copy; {new Date().getFullYear()} TrafficFlow AI. All rights reserved. Built for SEO Excellence.</p>
      </div>
    </footer>
  );
};

export default Footer;

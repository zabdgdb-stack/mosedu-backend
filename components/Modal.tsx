
import React from 'react';

interface ModalProps {
  title: string;
  message: string;
  onClose: () => void;
}

const Modal: React.FC<ModalProps> = ({ title, message, onClose }) => {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      
      {/* Modal Card */}
      <div className="relative glass bg-gray-900 rounded-3xl p-8 max-w-md w-full border border-purple-500/50 shadow-2xl shadow-purple-500/20 transform animate-in fade-in zoom-in duration-300">
        <div className="w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
          <i className="fa-solid fa-check text-white text-3xl"></i>
        </div>
        <h3 className="text-2xl font-bold text-white text-center mb-4">{title}</h3>
        <p className="text-gray-400 text-center mb-8 leading-relaxed">
          {message}
        </p>
        <button 
          onClick={onClose}
          className="w-full bg-white text-black py-3 rounded-xl font-bold hover:bg-gray-200 transition-colors"
        >
          Got it, thanks!
        </button>
      </div>
    </div>
  );
};

export default Modal;

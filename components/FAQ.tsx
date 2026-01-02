
import React, { useState } from 'react';

const FAQItem: React.FC<{ question: string; answer: string }> = ({ question, answer }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-gray-800 last:border-0">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex justify-between items-center py-6 text-left focus:outline-none group"
      >
        <span className="text-lg font-semibold text-gray-200 group-hover:text-purple-400 transition-colors">{question}</span>
        <i className={`fa-solid fa-chevron-down text-gray-500 transition-transform duration-300 ${isOpen ? 'rotate-180 text-purple-500' : ''}`}></i>
      </button>
      <div className={`overflow-hidden transition-all duration-300 ${isOpen ? 'max-h-48 pb-6' : 'max-h-0'}`}>
        <p className="text-gray-400">{answer}</p>
      </div>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "Is this traffic safe for AdSense?",
      answer: "While our traffic is designed to look human, we recommend it primarily for SEO ranking boosts rather than direct ad-revenue generation. Use at your own discretion with ad-heavy networks."
    },
    {
      question: "How long until I see ranking improvements?",
      answer: "Most clients see positive movements in their organic rankings within 14-21 days of starting a consistent campaign."
    },
    {
      question: "Can I target specific devices?",
      answer: "Absolutely. You can choose to simulate only mobile (Android/iOS) or desktop (Mac/Windows) traffic in your campaign settings."
    },
    {
      question: "Do you offer a free trial?",
      answer: "Yes, we offer 500 complimentary visits to all new accounts so you can test the quality of our network risk-free."
    }
  ];

  return (
    <section className="py-24 bg-[#030712]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold text-white text-center mb-12">Frequently Asked Questions</h2>
        <div className="glass rounded-3xl p-8">
          {faqs.map((faq, idx) => <FAQItem key={idx} {...faq} />)}
        </div>
      </div>
    </section>
  );
};

export default FAQ;

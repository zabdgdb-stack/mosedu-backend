
import React from 'react';

const Testimonials: React.FC = () => {
  const reviews = [
    {
      name: 'Sarah Jenkins',
      role: 'CEO at RankMaster Agency',
      content: 'TrafficFlow AI has completely changed how we handle SEO for our clients. The human behavior simulation is scary good. We saw a 40% jump in rankings within 30 days.',
      avatar: 'https://picsum.photos/seed/sarah/100/100'
    },
    {
      name: 'Michael Chen',
      role: 'E-commerce Specialist',
      content: "I've tried every traffic bot out there. Most get blocked in hours. TrafficFlow has been running consistently for 6 months without a single hitch. Unbeatable geo-targeting.",
      avatar: 'https://picsum.photos/seed/mike/100/100'
    },
    {
      name: 'David Ortiz',
      role: 'SEO Director',
      content: 'The bento-grid dashboard and the API integration make it so easy to scale. We now manage traffic for 50+ clients from one central hub. Pure automation magic.',
      avatar: 'https://picsum.photos/seed/david/100/100'
    }
  ];

  return (
    <section className="py-24 bg-[#030712]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-16">
        <h2 className="text-3xl font-bold text-white mb-4">Loved by Performance Marketers</h2>
        <p className="text-gray-400">Join 2,000+ businesses using our automation engine.</p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8">
        {reviews.map((review, idx) => (
          <div key={idx} className="glass p-8 rounded-3xl relative">
            <div className="flex items-center space-x-4 mb-6">
              <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full border-2 border-purple-500/30" />
              <div>
                <h4 className="font-bold text-white text-sm">{review.name}</h4>
                <p className="text-xs text-purple-400">{review.role}</p>
              </div>
            </div>
            <p className="text-gray-300 italic leading-relaxed">"{review.content}"</p>
            <div className="mt-6 flex space-x-1 text-yellow-500 text-xs">
              {[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star"></i>)}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Testimonials;

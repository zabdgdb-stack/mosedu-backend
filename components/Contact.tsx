
import React from 'react';

interface ContactProps {
  onSubmit: (e: React.FormEvent) => void;
}

const Contact: React.FC<ContactProps> = ({ onSubmit }) => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass rounded-[40px] border border-white/5 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          
          <div className="p-10 lg:p-20 bg-gradient-to-br from-purple-600/10 to-transparent">
            <h2 className="text-4xl lg:text-5xl font-black text-white mb-6">Need a Custom <br />Enterprise Build?</h2>
            <p className="text-gray-400 text-lg mb-10 leading-relaxed font-medium">
              Scaling beyond 1,000,000 visits? Our enterprise team specializes in custom behavioral scripts, dedicated proxy subnets, and white-label deployments.
            </p>
            
            <div className="space-y-6">
                {[
                    { icon: 'fa-envelope', label: 'Email Support', val: 'ops@trafficflow.ai' },
                    { icon: 'fa-discord', label: 'Discord Community', val: 'Join 5k+ Members' },
                    { icon: 'fa-headset', label: 'Enterprise Concierge', val: 'Scheduled Consultation' }
                ].map((item, i) => (
                    <div key={i} className="flex items-center space-x-4 group">
                        <div className="w-10 h-10 rounded-full bg-gray-900 border border-white/10 flex items-center justify-center text-purple-400 group-hover:bg-purple-500 group-hover:text-white transition-all">
                            <i className={`fa-solid ${item.icon}`}></i>
                        </div>
                        <div>
                            <p className="text-[10px] text-gray-500 uppercase font-bold tracking-widest">{item.label}</p>
                            <p className="text-white font-bold">{item.val}</p>
                        </div>
                    </div>
                ))}
            </div>
          </div>

          <div className="p-10 lg:p-20 bg-gray-900/50">
            <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Full Name</label>
                        <input type="text" placeholder="John Wick" required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-purple-500 outline-none transition-all" />
                    </div>
                    <div className="space-y-2">
                        <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Work Email</label>
                        <input type="email" placeholder="john@agency.com" required className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-purple-500 outline-none transition-all" />
                    </div>
                </div>
                
                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Company / Website URL</label>
                    <input type="text" placeholder="https://yourwebsite.com" className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-purple-500 outline-none transition-all" />
                </div>

                <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Your Requirements</label>
                    <textarea rows={4} placeholder="Tell us about your traffic goals..." className="w-full bg-black/40 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-purple-500 outline-none transition-all resize-none"></textarea>
                </div>

                <button type="submit" className="w-full bg-white text-black font-black py-4 rounded-xl hover:bg-gray-200 transition-colors shadow-xl">
                    Submit Project Inquiry
                </button>
                <p className="text-[10px] text-center text-gray-600 uppercase tracking-widest">By clicking submit, you agree to our bot usage policy.</p>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;

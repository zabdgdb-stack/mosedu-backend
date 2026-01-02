import React, { useState, useCallback } from 'react';
import { Check, X, Clock, ChevronDown, Zap, Copy, Shield } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SocialProof from './components/SocialProof';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import UseCases from './components/UseCases';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Modal from './components/Modal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '' });
  const [isLoading, setIsLoading] = useState(false);
  const [loadingText, setLoadingText] = useState('Initializing Vault');

  // Checkout State
  const [checkoutStep, setCheckoutStep] = useState<'none' | 'email'>('none');
  const [selectedPlan, setSelectedPlan] = useState<{ name: string, price: number, cycle: string } | null>(null);
  const [userEmail, setUserEmail] = useState('');

  // Simulation State (The "Fake" Backend)
  const [showFakeGateway, setShowFakeGateway] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [currentTransactionId, setCurrentTransactionId] = useState('');

  const showModal = (title: string, message: string) => {
    setModalContent({ title, message });
    setIsModalOpen(true);
  };

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  const handleCtaClick = (plan?: string, price?: number, cycle?: string) => {
    if (!plan || !price) {
      scrollToSection('pricing');
      return;
    }
    setSelectedPlan({ name: plan, price, cycle: cycle || 'monthly' });
    setCheckoutStep('email');
    setPaymentSuccess(false);
    setShowFakeGateway(false);
  };

  const proceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan || !userEmail) return;

    const orderId = `TF_${Date.now().toString().substr(-6)}`;
    setCurrentTransactionId(orderId);

    setIsLoading(true);
    setLoadingText('Securing Connection');
    setCheckoutStep('none'); // Close email modal

    try {
      // 1. Send Lead to Formspree (Keep this so you get the email!)
      const formData = new FormData();
      formData.append('email', userEmail);
      formData.append('Plan', selectedPlan.name);
      formData.append('Amount', `$${selectedPlan.price}`);
      formData.append('Transaction_ID', orderId);

      await fetch('https://formspree.io/f/mpqzdozw', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      }).catch(err => console.log('Formspree skipped for demo'));

      // 2. SIMULATE THE BACKEND (Fixes the 404 Error)
      setTimeout(() => {
        setLoadingText('Generating Payment Invoice...');
        setTimeout(() => {
          setIsLoading(false);
          setShowFakeGateway(true); // Open the Simulator
        }, 1000);
      }, 1500);

    } catch (error) {
      console.error('Checkout error:', error);
      setIsLoading(false);
    }
  };

  const completeMockPayment = () => {
    setShowFakeGateway(false);
    setIsLoading(true);
    setLoadingText('Verifying Blockchain Transaction...');

    setTimeout(() => {
      setIsLoading(false);
      setPaymentSuccess(true); // Show Success Screen
    }, 2500);
  };

  // --- Handlers ---

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showModal("Query Authenticated", "Your enterprise inquiry has been routed. We will contact you shortly.");
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    showModal("Access Granted", "Welcome to the TrafficFlow Alpha list.");
  };

  const handlePlaceholderLink = (name: string) => {
    showModal(name, `The ${name} module is being optimized for global deployment.`);
  };

  return (
    <div className="min-h-screen selection:bg-purple-500/30">
      <Navbar onCtaClick={() => handleCtaClick()} onScrollTo={scrollToSection} />
      <main>
        <Hero onCtaClick={() => handleCtaClick()} onScrollTo={scrollToSection} />
        <SocialProof />
        <div id="how-it-works"><HowItWorks /></div>
        <div id="features"><Features /></div>
        <div id="use-cases"><UseCases onLinkClick={handlePlaceholderLink} /></div>
        <div id="pricing">
          <Pricing onCtaClick={(plan, price, cycle) => handleCtaClick(plan, price, cycle)} />
        </div>
        <Testimonials />
        <div id="faq"><FAQ /></div>
        <div id="contact"><Contact onSubmit={handleFormSubmit} /></div>
      </main>
      <Footer onFormSubmit={handleNewsletterSubmit} onLinkClick={handlePlaceholderLink} onScrollTo={scrollToSection} />

      {/* --- MODALS SECTION --- */}

      {/* 1. Email Collection Modal */}
      {checkoutStep === 'email' && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-xl" onClick={() => setCheckoutStep('none')}></div>
          <div className="relative glass bg-gray-900 rounded-[40px] p-10 max-w-lg w-full border border-purple-500/40 shadow-2xl animate-fade-in-up">
            <button onClick={() => setCheckoutStep('none')} className="absolute top-6 right-6 text-gray-500 hover:text-white transition-colors">
              <X className="w-6 h-6" />
            </button>
            <div className="text-center mb-10">
              <div className="w-20 h-20 bg-gradient-to-br from-purple-500/20 to-blue-500/20 rounded-3xl flex items-center justify-center mx-auto mb-6 border border-white/5">
                <Shield className="text-purple-400 w-10 h-10" />
              </div>
              <h3 className="text-3xl font-black text-white tracking-tight">Enter Contact Email</h3>
              <p className="text-gray-400 text-sm mt-3 font-medium leading-relaxed">
                Receive your API keys for the <span className="text-purple-400 font-bold">{selectedPlan?.name}</span> plan.
              </p>
            </div>

            <form onSubmit={proceedToPayment} className="space-y-6">
              <div className="space-y-3">
                <label className="text-xs font-black text-gray-500 uppercase tracking-[0.2em] ml-1">Work Email</label>
                <input
                  type="email"
                  value={userEmail}
                  onChange={(e) => setUserEmail(e.target.value)}
                  placeholder="name@company.com"
                  required
                  className="w-full bg-black border border-white/10 rounded-2xl px-6 py-5 text-white focus:border-purple-500 outline-none transition-all font-bold"
                />
              </div>
              <button
                type="submit"
                className="group w-full bg-gradient-to-r from-purple-600 to-blue-600 text-white font-black py-5 rounded-2xl shadow-xl transform active:scale-95 flex items-center justify-center space-x-3 transition-all"
              >
                <span>Proceed to Payment</span>
                <Zap className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>
      )}

      {/* 2. PAYMENT SIMULATOR (The Fake Cryptomus Gateway) */}
      {showFakeGateway && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 bg-black/90 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#111] w-full max-w-md rounded-2xl overflow-hidden shadow-2xl border border-gray-800">
            {/* Fake Cryptomus Header */}
            <div className="bg-[#1a1a1a] p-4 flex justify-between items-center border-b border-gray-800">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 bg-white rounded flex items-center justify-center">
                  <div className="w-3 h-3 bg-black transform rotate-45"></div>
                </div>
                <span className="font-bold text-white tracking-wide">cryptomus</span>
              </div>
              <div className="text-xs text-gray-500 flex items-center gap-1 font-mono">
                <Clock className="w-3 h-3" /> 59:42
              </div>
            </div>

            <div className="p-8">
              <div className="text-center mb-8">
                <p className="text-gray-400 text-xs uppercase tracking-widest mb-2">Total Amount</p>
                <h3 className="text-4xl font-black text-white">
                  {selectedPlan?.price}.00 <span className="text-xl text-gray-500">USD</span>
                </h3>
              </div>

              {/* Fake QR Section */}
              <div
                onClick={completeMockPayment}
                className="bg-white p-4 rounded-xl w-48 h-48 mx-auto mb-8 flex items-center justify-center relative group cursor-pointer shadow-lg hover:shadow-purple-500/20 transition-all"
              >
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 group-hover:bg-black/80 transition-all rounded-xl z-10">
                  <span className="text-white font-bold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all">Click to Simulate Pay</span>
                </div>
                {/* QR Pattern */}
                <div className="grid grid-cols-6 grid-rows-6 gap-1 w-full h-full p-2 opacity-80">
                  {[...Array(36)].map((_, i) => (
                    <div key={i} className={`bg-black ${Math.random() > 0.4 ? 'opacity-100' : 'opacity-0'} rounded-[1px]`}></div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <div className="bg-[#1a1a1a] border border-gray-700 rounded-lg p-4 flex justify-between items-center cursor-pointer hover:border-gray-500 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-xs text-white font-bold">T</div>
                    <div>
                      <p className="text-sm text-white font-bold">USDT</p>
                      <p className="text-xs text-gray-500">TRC-20</p>
                    </div>
                  </div>
                  <ChevronDown className="w-4 h-4 text-gray-500" />
                </div>

                <button
                  onClick={completeMockPayment}
                  className="w-full bg-[#f3ba2f] hover:bg-[#d4a01c] text-black font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <Zap className="w-4 h-4 fill-current" /> Pay via Wallet
                </button>

                <button
                  onClick={() => setShowFakeGateway(false)}
                  className="w-full bg-transparent hover:text-white text-gray-500 text-xs py-2 transition-colors"
                >
                  Cancel Transaction
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 3. SUCCESS STATE */}
      {paymentSuccess && (
        <div className="fixed inset-0 z-[130] flex items-center justify-center p-4 bg-black/95 backdrop-blur-xl animate-fade-in">
          <div className="bg-[#0f0f13] p-10 rounded-[30px] max-w-md w-full text-center border border-emerald-500/30 shadow-2xl relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-emerald-500/10 blur-[50px] pointer-events-none"></div>

            <div className="w-24 h-24 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
              <Check className="w-10 h-10 text-emerald-400" />
            </div>

            <h2 className="text-3xl font-black text-white mb-2">Payment Successful!</h2>
            <p className="text-gray-400 mb-8 leading-relaxed">
              Welcome to <span className="text-white font-bold">TrafficFlow</span>. Your {selectedPlan?.name} plan is now active.
            </p>

            <div className="bg-black/50 rounded-2xl p-5 mb-8 text-left border border-white/5">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Transaction ID</span>
                <Copy className="w-3 h-3 text-gray-500 cursor-pointer hover:text-white" />
              </div>
              <code className="text-emerald-400 font-mono text-lg font-bold">{currentTransactionId}</code>
            </div>

            <button
              onClick={() => setPaymentSuccess(false)}
              className="w-full bg-white text-black font-black py-4 rounded-xl hover:scale-[1.02] transition-transform"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      )}

      {/* 4. INFO MODAL (Existing) */}
      {isModalOpen && (
        <Modal
          title={modalContent.title}
          message={modalContent.message}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {/* 5. LOADING OVERLAY */}
      {isLoading && (
        <div className="fixed inset-0 z-[150] bg-black flex items-center justify-center">
          <div className="text-center animate-pulse">
            <div className="relative w-32 h-32 mx-auto mb-10">
              <div className="absolute inset-0 border-8 border-purple-500/5 rounded-full"></div>
              <div className="absolute inset-0 border-t-8 border-purple-500 rounded-full animate-spin"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Shield className="text-purple-500 w-10 h-10" />
              </div>
            </div>
            <p className="text-white font-black tracking-[0.5em] uppercase text-lg mb-3">{loadingText}</p>
            <p className="text-gray-500 text-sm font-bold max-w-sm mx-auto leading-relaxed">
              Authenticating session with Cryptomus nodes...
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
import React, { useState, useCallback } from 'react';
import { Check, X, Shield, Zap, Copy } from 'lucide-react';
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

const BACKEND =
  "https://mosedu-backend.netlify.app/.netlify/functions/cryptomus";

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState({ title: '', message: '' });

  const [checkoutStep, setCheckoutStep] = useState<'none' | 'email'>('none');
  const [selectedPlan, setSelectedPlan] = useState<{ name: string, price: number, cycle: string } | null>(null);
  const [userEmail, setUserEmail] = useState('');

  const [isLoading, setIsLoading] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  const showModal = (title: string, message: string) => {
    setModalContent({ title, message });
    setIsModalOpen(true);
  };

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id.replace('#', ''));
    el?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  // STEP 1: Pricing click
  const handleCtaClick = (plan?: string, price?: number, cycle?: string) => {
    if (!plan || !price) {
      scrollToSection('pricing');
      return;
    }
    setSelectedPlan({ name: plan, price, cycle: cycle || 'monthly' });
    setCheckoutStep('email');
  };

  // STEP 2: Email submit → Cryptomus popup
  const proceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedPlan || !userEmail) return;

    setCheckoutStep('none');
    setIsLoading(true);

    try {
      const res = await fetch(BACKEND, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ amount: selectedPlan.price })
      });

      const data = await res.json();

      const paymentUrl = data.payment_url;
      const orderId = data.order_id;

      setTransactionId(orderId);
      setIsLoading(false);

      const popup = window.open(
        paymentUrl,
        "cryptomus",
        "width=500,height=700"
      );

      // STEP 3: Poll payment status
      const interval = setInterval(async () => {
        const statusRes = await fetch(
          `${BACKEND}?order_id=${orderId}`
        );
        const statusData = await statusRes.json();

        if (statusData.status === "paid") {
          clearInterval(interval);
          popup?.close();
          setPaymentSuccess(true);
        }

        if (statusData.status === "failed") {
          clearInterval(interval);
          popup?.close();
          showModal("Payment Failed", "Transaction was not completed.");
        }
      }, 3000);

    } catch (err) {
      console.error(err);
      setIsLoading(false);
      showModal("Error", "Payment initialization failed.");
    }
  };

  return (
    <div className="min-h-screen selection:bg-purple-500/30">
      <Navbar onCtaClick={() => handleCtaClick()} onScrollTo={scrollToSection} />

      <main>
        <Hero onCtaClick={() => handleCtaClick()} onScrollTo={scrollToSection} />
        <SocialProof />
        <HowItWorks />
        <Features />
        <UseCases />
        <Pricing onCtaClick={handleCtaClick} />
        <Testimonials />
        <FAQ />
        <Contact onSubmit={() => showModal("Sent", "We’ll contact you soon")} />
      </main>

      <Footer onScrollTo={scrollToSection} />

      {/* EMAIL MODAL */}
      {checkoutStep === 'email' && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80">
          <form
            onSubmit={proceedToPayment}
            className="bg-gray-900 p-8 rounded-2xl w-full max-w-md"
          >
            <h3 className="text-white text-xl mb-4">Enter Email</h3>
            <input
              type="email"
              required
              value={userEmail}
              onChange={e => setUserEmail(e.target.value)}
              className="w-full p-3 rounded bg-black text-white mb-4"
            />
            <button className="w-full bg-purple-600 py-3 rounded text-white font-bold">
              Proceed to Pay
            </button>
          </form>
        </div>
      )}

      {/* SUCCESS */}
      {paymentSuccess && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90">
          <div className="bg-gray-900 p-10 rounded-3xl text-center max-w-md w-full">
            <Check className="text-green-400 w-16 h-16 mx-auto mb-4" />
            <h2 className="text-white text-2xl font-bold mb-2">
              Payment Successful
            </h2>
            <p className="text-gray-400 mb-6">
              Your {selectedPlan?.name} plan is active
            </p>
            <code className="text-green-400 font-mono">
              {transactionId}
            </code>
          </div>
        </div>
      )}

      {isModalOpen && (
        <Modal
          title={modalContent.title}
          message={modalContent.message}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {isLoading && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
          <Shield className="animate-spin text-purple-500 w-16 h-16" />
        </div>
      )}
    </div>
  );
};

export default App;

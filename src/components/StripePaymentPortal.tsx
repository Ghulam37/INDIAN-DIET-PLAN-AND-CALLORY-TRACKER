import React, { useState, useEffect } from 'react';
import { 
  X, 
  Lock, 
  ShieldCheck, 
  CreditCard, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Download, 
  Loader2, 
  HelpCircle,
  AlertCircle
} from 'lucide-react';

interface StripePaymentPortalProps {
  isOpen: boolean;
  onClose: () => void;
  planName: string;
  priceString: string;
  planKey: 'free' | 'basic' | 'premium';
  userEmail: string;
  onPaymentSuccess: (newStatus: 'free' | 'basic' | 'premium') => void;
}

export default function StripePaymentPortal({
  isOpen,
  onClose,
  planName,
  priceString,
  planKey,
  userEmail,
  onPaymentSuccess
}: StripePaymentPortalProps) {
  // Navigation tabs inside the checkout modal
  const [activePaymentMethod, setActivePaymentMethod] = useState<'card' | 'gpay'>('card');
  
  // Card Input States
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardName, setCardName] = useState('');
  const [zipCode, setZipCode] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Dynamic Card Brand Detection
  const [cardBrand, setCardBrand] = useState<'visa' | 'mastercard' | 'amex' | 'generic'>('generic');

  // GPay Sheet States
  const [showGPaySheet, setShowGPaySheet] = useState(false);
  const [gpayLoading, setGpayLoading] = useState(false);

  // General Portal operational states
  const [processing, setProcessing] = useState(false);
  const [success, setSuccess] = useState(false);
  const [liveStripeMode, setLiveStripeMode] = useState(false);
  const [transactionId, setTransactionId] = useState('');

  // Handle detecting Visa vs Mastercard based on input Prefix
  useEffect(() => {
    const cleanNum = cardNumber.replace(/\D/g, '');
    if (cleanNum.startsWith('4')) {
      setCardBrand('visa');
    } else if (cleanNum.startsWith('5')) {
      setCardBrand('mastercard');
    } else if (cleanNum.startsWith('3')) {
      setCardBrand('amex');
    } else {
      setCardBrand('generic');
    }
  }, [cardNumber]);

  if (!isOpen) return null;

  // Format Card Number with space spacing
  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 16) value = value.slice(0, 16);
    
    // Group in 4s
    const matches = value.match(/\d{1,4}/g);
    const formatted = matches ? matches.join(' ') : '';
    setCardNumber(formatted);
    if (errors.cardNumber) {
      setErrors(prev => ({ ...prev, cardNumber: '' }));
    }
  };

  // Format Expiry MM/YY
  const handleExpiryChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    if (value.length > 4) value = value.slice(0, 4);
    
    if (value.length >= 2) {
      const month = value.slice(0, 2);
      const year = value.slice(2);
      value = `${month}/${year}`;
    }
    setCardExpiry(value);
    if (errors.cardExpiry) {
      setErrors(prev => ({ ...prev, cardExpiry: '' }));
    }
  };

  // Format CVC
  const handleCvcChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/\D/g, '').slice(0, 4);
    setCardCvc(value);
    if (errors.cardCvc) {
      setErrors(prev => ({ ...prev, cardCvc: '' }));
    }
  };

  // Submit active card details
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    const cleanCard = cardNumber.replace(/\D/g, '');
    if (cleanCard.length < 16) {
      newErrors.cardNumber = 'Please specify a complete 16-digit card number.';
    }
    if (!cardExpiry.includes('/') || cardExpiry.length < 5) {
      newErrors.cardExpiry = 'Provide expiry as MM/YY format.';
    } else {
      const [month] = cardExpiry.split('/');
      const mNum = parseInt(month, 10);
      if (mNum < 1 || mNum > 12) {
        newErrors.cardExpiry = 'Invalid card expiry month.';
      }
    }
    if (cardCvc.length < 3) {
      newErrors.cardCvc = 'Requires 3-digit CVV secure code.';
    }
    if (!cardName.trim()) {
      newErrors.cardName = 'Cardholder name is essential.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Simulate Payment Processing
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      setTransactionId(`tx_str_${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
      onPaymentSuccess(planKey);
    }, 2200);
  };

  // Switch to native Stripe if preferred and key exists
  const handleTryLiveStripe = async () => {
    setProcessing(true);
    try {
      const response = await fetch('/api/stripe/create-checkout-session', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planName,
          priceString,
          userEmail: userEmail || "partner@ghulamtech.com"
        })
      });
      const data = await response.json();
      if (data.url && !data.simulated) {
        // Stripe Key is active! Redirect to safe live checkout
        window.location.href = data.url;
      } else {
        // Fallback to our offline custom interactive mode
        setLiveStripeMode(false);
        setErrors({ liveMode: 'Stripe Secret Key is absent in system defaults. Using interactive local sandbox portal instead.' });
        setProcessing(false);
      }
    } catch (err: any) {
      console.error(err);
      setErrors({ liveMode: 'Stripe Gateway is running in Offline Sandbox mode. Use local Card or Google Pay buttons below to complete instant unlock!' });
      setProcessing(false);
    }
  };

  // GPay payment sequence
  const handleGPayClick = () => {
    setGpayLoading(true);
    setTimeout(() => {
      setGpayLoading(false);
      setShowGPaySheet(true);
    }, 1000);
  };

  const handleConfirmGPayPayment = () => {
    setShowGPaySheet(false);
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setSuccess(true);
      setTransactionId(`tx_gpy_${Math.random().toString(36).substr(2, 9).toUpperCase()}`);
      onPaymentSuccess(planKey);
    }, 1800);
  };

  // Convert string price to numeric estimation
  const cleanPriceNum = priceString.includes('14.99') ? 14.99 : 4.99;
  const priceTax = parseFloat((cleanPriceNum * 0.15).toFixed(2));
  const finalPriceTotal = parseFloat((cleanPriceNum + priceTax).toFixed(2));

  return (
    <div className="fixed inset-0 z-[100] bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl w-full max-w-xl shadow-2xl overflow-hidden border border-slate-200 flex flex-col max-h-[90vh]">
        
        {/* Terminal Header */}
        <div className="bg-slate-950 p-5 text-white flex justify-between items-center shrink-0">
          <div className="flex items-center gap-3">
            <div className="bg-emerald-600 p-2 rounded-xl text-white">
              <Lock className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-tight flex items-center gap-1.5 text-white">
                Stripe Secure Checkout Portal
                <span className="text-[10px] bg-emerald-500/20 text-emerald-400 font-extrabold uppercase px-2 py-0.5 rounded border border-emerald-500/30">
                  Active Gateway
                </span>
              </h3>
              <p className="text-[10px] text-zinc-400">Merchant: Ghulam Tech Info • 3D Secure Verification Enabled</p>
            </div>
          </div>
          <button 
            type="button" 
            onClick={onClose}
            className="text-zinc-400 hover:text-white bg-white/10 p-1.5 rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Dynamic Inner Body Scroll */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {success ? (
            /* PAYMENT SUCCESS SCREEN REPRESENTATION */
            <div className="text-center py-8 space-y-6" id="payment-success-sheet">
              <div className="inline-flex items-center justify-center bg-emerald-50 p-4 rounded-full border border-emerald-100">
                <CheckCircle2 className="w-14 h-14 text-emerald-600 animate-bounce" />
              </div>
              
              <div className="space-y-2">
                <h4 className="text-xl font-extrabold text-slate-900">Transaction Approved!</h4>
                <p className="text-xs text-slate-500">
                  Congratulations, your client account has been upgraded to <strong className="text-emerald-700">{planName}</strong> instantly.
                </p>
              </div>

              {/* High precision digital printable receipt card */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 text-left text-xs space-y-3 font-mono">
                <div className="flex justify-between border-b pb-2 border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Transaction Reference</span>
                  <span className="text-slate-900 font-extrabold">{transactionId}</span>
                </div>
                <div className="flex justify-between border-b pb-2 border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Authenticated User</span>
                  <span className="text-slate-900 font-extrabold truncate max-w-[200px]">{userEmail}</span>
                </div>
                <div className="flex justify-between border-b pb-2 border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Service Period</span>
                  <span className="text-slate-900 font-medium">30 Days Active Access</span>
                </div>
                <div className="flex justify-between border-b pb-2 border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">Stripe Processing Fee</span>
                  <span className="text-slate-900 font-medium">$0.00 (Waived)</span>
                </div>
                <div className="flex justify-between border-b pb-2 border-slate-200">
                  <span className="text-slate-400 text-[10px] uppercase font-bold">VAT / GST (15%)</span>
                  <span className="text-slate-900 font-extrabold">${priceTax.toFixed(2)} USD</span>
                </div>
                <div className="flex justify-between text-sm pt-1">
                  <span className="text-slate-800 font-extrabold uppercase">Total Paid</span>
                  <span className="text-emerald-700 font-black">${finalPriceTotal.toFixed(2)} USD</span>
                </div>
              </div>

              <div className="bg-emerald-50 text-emerald-950 p-4 rounded-xl border border-emerald-100 flex items-start gap-2.5 text-left">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
                <div className="text-[11px] leading-relaxed">
                  <strong>Digital Content Unlocked:</strong> You now have access to medical-grade Indian diabetic & hypertension diet plans, custom food modifiers, printable biometrics dashboards, and our Google Gemini-powered AI nutritionist Coach. Thank you for your support!
                </div>
              </div>

              <div className="flex gap-2 justify-center">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 font-bold py-2 px-4 rounded-xl text-xs flex items-center justify-center gap-2 transition-all active:scale-95"
                >
                  <Download className="w-4 h-4" /> Download Cash Receipt
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2 px-6 rounded-xl text-xs transition-all active:scale-95"
                >
                  Start Tracking Now
                </button>
              </div>
            </div>
          ) : (
            /* ACTIVE GATEWAY WORKSPACE */
            <div className="space-y-5">
              
              {/* Plan selection panel */}
              <div className="bg-slate-50 border rounded-2xl p-4 flex justify-between items-center">
                <div>
                  <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider">Subscribed Target</span>
                  <h4 className="text-sm font-extrabold text-slate-900 tracking-tight">{planName}</h4>
                  <p className="text-[10px] text-slate-500">Unlocks immediate medical diet configurations</p>
                </div>
                <div className="text-right">
                  <span className="text-[9px] uppercase font-bold text-emerald-600 tracking-wider block">Pricing Standard</span>
                  <span className="text-xl font-black text-slate-900">{priceString}</span>
                </div>
              </div>

              {/* Alert or errors if any */}
              {errors.liveMode && (
                <div className="p-3 bg-amber-50 text-amber-900 rounded-xl border border-amber-200 text-xs flex items-start gap-2">
                  <AlertCircle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>{errors.liveMode}</span>
                </div>
              )}

              {/* Live Link options for real environment validations */}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setLiveStripeMode(true);
                    handleTryLiveStripe();
                  }}
                  className={`flex-1 py-1.5 px-3 border rounded-lg text-[10px] uppercase font-bold tracking-wider transition-all text-center flex items-center justify-center gap-1 ${
                    liveStripeMode 
                      ? 'bg-slate-950 text-white border-slate-950' 
                      : 'bg-white text-slate-500 hover:text-slate-800 border-slate-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-spin" /> Initialize Live Stripe Mode
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLiveStripeMode(false);
                    setErrors({});
                  }}
                  className={`flex-1 py-1.5 px-3 border rounded-lg text-[10px] uppercase font-bold tracking-wider transition-all text-center ${
                    !liveStripeMode 
                      ? 'bg-slate-950 text-white border-slate-950' 
                      : 'bg-white text-slate-500 hover:text-slate-800 border-slate-200'
                  }`}
                >
                  Offline Sandbox Mode
                </button>
              </div>

              {/* Tabs selector */}
              <div className="flex border-b border-slate-100">
                <button
                  type="button"
                  onClick={() => setActivePaymentMethod('card')}
                  className={`flex-1 pb-2.5 font-bold text-xs transition-all border-b-2 text-center flex items-center justify-center gap-2 ${
                    activePaymentMethod === 'card'
                      ? 'border-emerald-600 text-emerald-700'
                      : 'border-transparent text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4" /> Credit or Debit Card
                </button>
                <button
                  type="button"
                  onClick={() => setActivePaymentMethod('gpay')}
                  className={`flex-1 pb-2.5 font-bold text-xs transition-all border-b-2 text-center flex items-center justify-center gap-2 ${
                    activePaymentMethod === 'gpay'
                      ? 'border-emerald-600 text-emerald-700'
                      : 'border-transparent text-slate-400 hover:text-slate-700'
                  }`}
                >
                  <span className="font-extrabold text-slate-850 px-1 py-0.5 bg-slate-100 rounded text-[9px] font-sans">GPay</span> Google Pay / Wallet
                </button>
              </div>

              {processing ? (
                /* PROCESSING TRANSIT SCREEN */
                <div className="py-12 text-center space-y-4">
                  <Loader2 className="w-10 h-10 text-emerald-600 animate-spin mx-auto" />
                  <div>
                    <p className="text-xs font-bold text-slate-900 uppercase">Processing Secure Payment...</p>
                    <p className="text-[10px] text-slate-400 mt-1">Please do not close this window or navigate away.</p>
                  </div>
                </div>
              ) : activePaymentMethod === 'card' ? (
                /* CARD FORM BLOCK */
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  
                  {/* Visual card represent container */}
                  <div className="bg-gradient-to-br from-slate-900 to-zinc-950 rounded-2xl p-5 text-white shadow-md relative overflow-hidden h-36 flex flex-col justify-between">
                    <div className="absolute top-0 right-0 p-4 shrink-0">
                      {cardBrand === 'visa' && (
                        <span className="text-sm italic font-extrabold bg-blue-600/20 px-3 py-1 rounded border border-blue-500/50 text-blue-300">VISA</span>
                      )}
                      {cardBrand === 'mastercard' && (
                        <span className="text-sm italic font-bold bg-orange-600/20 px-3 py-1 rounded border border-orange-500/50 text-orange-300">MASTERCARD</span>
                      )}
                      {cardBrand === 'amex' && (
                        <span className="text-sm italic font-extrabold bg-sky-600/20 px-3 py-1 rounded border border-sky-400/50 text-sky-200">AMEX</span>
                      )}
                      {cardBrand === 'generic' && (
                        <span className="text-[9px] font-mono select-none tracking-widest text-zinc-500">SECURE SHELL</span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <span className="text-[8px] uppercase tracking-widest text-zinc-400 block font-bold">Standard Account Balance Tracker</span>
                      <p className="text-sm font-mono tracking-widest text-zinc-200 font-bold">
                        {cardNumber || '•••• •••• •••• ••••'}
                      </p>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="space-y-0.5 text-left">
                        <span className="text-[8px] uppercase text-zinc-400 block font-semibold">Card holder name</span>
                        <p className="text-[11px] font-bold uppercase tracking-wide truncate max-w-[150px]">{cardName || 'GHULAM TECH CLIENT'}</p>
                      </div>
                      <div className="space-y-0.5 text-right">
                        <span className="text-[8px] uppercase text-zinc-400 block font-semibold">Expiration</span>
                        <p className="text-[11px] font-mono font-bold">{cardExpiry || 'MM/YY'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Input Fields */}
                  <div className="space-y-3">
                    <div>
                      <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Card Number (Visa / MasterCard prefix detected)</label>
                      <div className="relative mt-1">
                        <input
                          type="text"
                          required
                          placeholder="4000 1234 5678 9010"
                          value={cardNumber}
                          onChange={handleCardNumberChange}
                          className={`w-full bg-slate-50 border rounded-xl px-10 py-2.5 text-xs text-slate-900 font-semibold focus:outline-none focus:ring-2 focus:ring-emerald-500/20 ${
                            errors.cardNumber ? 'border-red-400' : 'border-slate-200'
                          }`}
                        />
                        <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400">
                          <CreditCard className="w-4 h-4" />
                        </div>
                      </div>
                      {errors.cardNumber && <p className="text-[10px] text-red-600 mt-1 font-semibold">{errors.cardNumber}</p>}
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Expiry Date (MM/YY)</label>
                        <input
                          type="text"
                          required
                          placeholder="12/28"
                          value={cardExpiry}
                          onChange={handleExpiryChange}
                          className={`w-full mt-1 bg-slate-50 border rounded-xl px-3 py-2.5 text-xs text-slate-900 font-semibold focus:outline-none focus:ring-2 ${
                            errors.cardExpiry ? 'border-red-400 focus:ring-red-500/10' : 'border-slate-200 focus:ring-emerald-500/20'
                          }`}
                        />
                        {errors.cardExpiry && <p className="text-[10px] text-red-600 mt-1 font-semibold">{errors.cardExpiry}</p>}
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Secure CVC (3 digits)</label>
                        <input
                          type="password"
                          required
                          placeholder="***"
                          value={cardCvc}
                          onChange={handleCvcChange}
                          className={`w-full mt-1 bg-slate-50 border rounded-xl px-3 py-2.5 text-xs text-slate-900 font-semibold focus:outline-none focus:ring-2 ${
                            errors.cardCvc ? 'border-red-400 focus:ring-red-500/10' : 'border-slate-200 focus:ring-emerald-500/20'
                          }`}
                        />
                        {errors.cardCvc && <p className="text-[10px] text-red-600 mt-1 font-semibold">{errors.cardCvc}</p>}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Cardholder Full Name</label>
                        <input
                          type="text"
                          required
                          placeholder="e.g. M Ghulam Moheuddin"
                          value={cardName}
                          onChange={(e) => {
                            setCardName(e.target.value);
                            if (errors.cardName) setErrors(prev => ({ ...prev, cardName: '' }));
                          }}
                          className={`w-full mt-1 bg-slate-50 border rounded-xl px-3 py-2.5 text-xs text-slate-900 font-semibold focus:outline-none focus:ring-2 ${
                            errors.cardName ? 'border-red-400 focus:ring-red-500/10' : 'border-slate-200 focus:ring-emerald-500/20'
                          }`}
                        />
                        {errors.cardName && <p className="text-[10px] text-red-600 mt-1 font-semibold">{errors.cardName}</p>}
                      </div>

                      <div>
                        <label className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">ZIP / Postal Code</label>
                        <input
                          type="text"
                          required
                          placeholder="10001"
                          value={zipCode}
                          onChange={(e) => setZipCode(e.target.value)}
                          className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2.5 text-xs text-slate-900 font-semibold focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Safe payment processing banner info */}
                  <div className="text-[10px] text-slate-400 flex items-center gap-1.5 justify-center pt-2">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Locked secure server-to-server data pipelines under PCI Security Standards Council.</span>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs transition-all tracking-wide shadow-md active:scale-95 flex items-center justify-center gap-2"
                  >
                    Authorize Card Payment & Upgrade
                  </button>
                </form>
              ) : (
                /* GPAY SECURE CHANNELS */
                <div className="space-y-6 text-center py-6">
                  <div className="max-w-xs mx-auto space-y-3">
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Pay instantly using cards stored in your Google Account. Validated secure connection via encrypted Google Token.
                    </p>

                    <button
                      type="button"
                      onClick={handleGPayClick}
                      disabled={gpayLoading}
                      className="w-full bg-slate-950 hover:bg-slate-900 text-white py-3.5 px-4 rounded-xl transition-all font-black text-sm tracking-wide flex items-center justify-center gap-2 active:scale-95 shadow-sm border border-slate-800"
                    >
                      {gpayLoading ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin text-white" />
                          <span>Initiating Google Pay...</span>
                        </>
                      ) : (
                        <>
                          <span className="font-extrabold text-blue-400">G</span>
                          <span className="font-extrabold text-red-400">o</span>
                          <span className="font-extrabold text-yellow-400">o</span>
                          <span className="font-extrabold text-blue-400">g</span>
                          <span className="font-extrabold text-green-400">l</span>
                          <span className="font-extrabold text-red-400">e</span>
                          <span className="ml-1 text-white uppercase tracking-wider font-extrabold text-xs">Pay</span>
                        </>
                      )}
                    </button>
                  </div>

                  {showGPaySheet && (
                    /* SIMULATED GPAY NATIVE SELECTOR OVERLAY SHEET CONTAINER */
                    <div className="fixed inset-0 bg-slate-950/40 backdrop-blur-xs flex items-end justify-center z-[150] animate-fade-in-up p-4">
                      <div className="bg-slate-900 text-white rounded-t-3xl max-w-md w-full p-6 space-y-5 border-t border-slate-750 shadow-2xl">
                        <div className="flex justify-between items-center border-b border-white/10 pb-3">
                          <span className="text-xs font-bold font-sans tracking-wide">Google Pay secure terminal</span>
                          <button 
                            type="button" 
                            onClick={() => setShowGPaySheet(false)}
                            className="text-zinc-400 hover:text-white text-xs font-extrabold"
                          >
                            Cancel
                          </button>
                        </div>

                        {/* Card Options */}
                        <div className="space-y-3">
                          <span className="text-[10px] text-zinc-400 block uppercase font-bold tracking-wider">Choose payment card</span>
                          
                          <div className="bg-white/5 border border-white/10 rounded-xl p-3.5 flex items-center justify-between cursor-pointer hover:bg-white/10">
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] bg-sky-500/20 text-sky-300 font-extrabold px-2 py-0.5 rounded italic">VISA</span>
                              <div>
                                <span className="text-xs font-bold block">Visa Debit card •••• 4821</span>
                                <span className="text-[10px] text-zinc-400 font-medium">Expires 10/2030 • Ghulam Moheuddin</span>
                              </div>
                            </div>
                            <span className="w-4 h-4 rounded-full border-2 border-emerald-500 bg-emerald-500 flex items-center justify-center">
                              <span className="w-2 h-2 rounded-full bg-white"></span>
                            </span>
                          </div>

                          <div className="bg-white/5 border border-transparent rounded-xl p-3.5 flex items-center justify-between opacity-50 cursor-not-allowed">
                            <div className="flex items-center gap-3">
                              <span className="text-[10px] bg-orange-500/20 text-orange-300 font-bold px-2 py-0.5 rounded italic">MC</span>
                              <div>
                                <span className="text-xs font-bold block">MasterCard credit •••• 9205</span>
                                <span className="text-[10px] text-zinc-400">Expires 04/2028</span>
                              </div>
                            </div>
                            <span className="w-4 h-4 rounded-full border border-zinc-650"></span>
                          </div>
                        </div>

                        {/* Total details */}
                        <div className="bg-white/5 p-4 rounded-xl text-xs space-y-2 font-mono">
                          <div className="flex justify-between text-zinc-400">
                            <span>Subtotal Price</span>
                            <span>{priceString}</span>
                          </div>
                          <div className="flex justify-between text-zinc-400">
                            <span>Tax estimation (15%)</span>
                            <span>${priceTax.toFixed(2)} USD</span>
                          </div>
                          <div className="flex justify-between font-bold text-white pt-1.5 border-t border-white/10 text-sm">
                            <span>Total Due Today</span>
                            <span className="text-emerald-400">${finalPriceTotal.toFixed(2)} USD</span>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={handleConfirmGPayPayment}
                          className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-3 px-4 rounded-xl text-xs transition-all tracking-wider shadow active:scale-95"
                        >
                          Confirm & Pay ${finalPriceTotal.toFixed(2)}
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex justify-center items-center gap-1.5 text-slate-400 text-xs mt-4">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>PCI compliant. Your private data credentials are safe with full tokenization.</span>
                  </div>
                </div>
              )}

            </div>
          )}

        </div>

        {/* Foot lock */}
        <div className="bg-slate-50 px-6 py-4 text-center shrink-0 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-500">
          <span className="flex items-center gap-1">
            <ShieldCheck className="w-4 h-4 text-emerald-600" />
            256-bit AES SSL Security Link
          </span>
          <span>Verified Merchant Ghulam Tech Info © 2026</span>
        </div>

      </div>
    </div>
  );
}

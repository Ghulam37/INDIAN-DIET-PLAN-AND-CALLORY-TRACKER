import React, { useState } from 'react';
import { CreditCard, Check, Sparkles, Shield, Rocket, Lock } from 'lucide-react';
import StripePaymentPortal from './StripePaymentPortal.tsx';
import SaasIcon from './SaasIcon.tsx';

interface SubscriptionSystemProps {
  currentStatus: 'free' | 'basic' | 'premium';
  userEmail: string;
  onUpdateStatus: (newStatus: 'free' | 'basic' | 'premium') => void;
}

export default function SubscriptionSystem({ currentStatus, userEmail, onUpdateStatus }: SubscriptionSystemProps) {
  const [loadingPlan, setLoadingPlan] = useState<string | null>(null);
  const [selectedPlan, setSelectedPlan] = useState<'free' | 'basic' | 'premium'>(currentStatus);

  // States to trigger and load the interactive payment portal
  const [isPortalOpen, setIsPortalOpen] = useState(false);
  const [targetPlanName, setTargetPlanName] = useState('');
  const [targetPriceString, setTargetPriceString] = useState('');
  const [targetPlanKey, setTargetPlanKey] = useState<'free' | 'basic' | 'premium'>('free');

  const plans = [
    {
      name: 'Free Trial',
      price: '$0.00',
      period: '7 Days',
      desc: 'Test the basic meal tracker features & BMI calculator tools.',
      features: [
        'Track daily calorie intakes',
        'Record weight indicators',
        'Standard water trackers',
        'Standard Indian food catalog'
      ],
      badge: 'Starter',
      statusKey: 'free' as const
    },
    {
      name: 'Basic Edition',
      price: '$4.99',
      period: 'month',
      desc: 'Perfect for enthusiasts keeping an active log over their Indian meal habits.',
      features: [
        'All Diet Plan Access (Weight Loss/Gain)',
        'Detailed macronutrient logging',
        'Weekly Blood Pressure trends',
        'Standard meal schedule planner'
      ],
      badge: 'Popular',
      statusKey: 'basic' as const
    },
    {
      name: 'Premium Coach',
      price: '$14.99',
      period: 'month',
      desc: 'The complete professional package for blood pressure management & intelligent diet automation.',
      features: [
        'Unlimited Elite Diet Plans (Diabetic/Hypertension)',
        '24/7 AI Nutrition Coach Advisor',
        'Advanced exportable PDF biometrics',
        'Apple Pay, Google Pay, Visa & Amex secure support',
        'Deeper health insights & priority features'
      ],
      badge: 'Best Value',
      statusKey: 'premium' as const
    }
  ];

  const handleCheckout = async (planName: string, priceString: string, planKey: 'free' | 'basic' | 'premium') => {
    if (planKey === 'free') {
      onUpdateStatus('free');
      alert("Switched to Free Trial! Dynamic 7-day limits are active.");
      return;
    }

    // Capture selection parameters and activate the checkout popup
    setTargetPlanName(planName);
    setTargetPriceString(priceString);
    setTargetPlanKey(planKey);
    setIsPortalOpen(true);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100" id="subscription-module">
      <div className="text-center max-w-xl mx-auto mb-8 flex flex-col items-center">
        <div className="bg-slate-50 p-2.5 rounded-full border border-slate-100 mb-3 shadow-xs">
          <SaasIcon size={64} />
        </div>
        <div className="inline-flex items-center gap-2 bg-emerald-50 text-emerald-800 text-xs px-3 py-1.5 rounded-full font-semibold border border-emerald-100 mb-3">
          <Sparkles className="w-3.5 h-3.5" />
          Flexible Health Goals Subscriptions
        </div>
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">Choose Your Path to Fitness</h2>
        <p className="text-sm text-slate-500 mt-2 leading-relaxed">
          Unlock personalized Indian meal plans, record critical blood pressure metrics, and consult with our interactive AI Nutrition Coach under full GDPR privacy guidelines.
        </p>
      </div>

      {/* Plans List */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((p) => {
          const isCurrent = currentStatus === p.statusKey;
          return (
            <div 
              key={p.name}
              className={`rounded-2xl p-6 border transition-all relative flex flex-col justify-between ${
                isCurrent 
                  ? 'border-emerald-600 ring-2 ring-emerald-600/10 shadow-lg bg-emerald-50/10' 
                  : 'border-slate-200 hover:border-slate-300 bg-white'
              }`}
            >
              {isCurrent && (
                <span className="absolute top-0 right-6 -translate-y-1/2 bg-emerald-600 text-white text-[10px] uppercase font-bold tracking-widest px-3 py-1 rounded-full">
                  Current Active
                </span>
              )}

              <div>
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      {p.badge}
                    </span>
                    <h3 className="text-lg font-bold text-slate-900 mt-0.5">{p.name}</h3>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl font-black text-slate-900">{p.price}</span>
                    <span className="text-xs text-slate-500 block">/ {p.period}</span>
                  </div>
                </div>

                <p className="text-xs text-slate-500 mb-6 leading-relaxed">{p.desc}</p>

                <div className="border-t border-slate-100 pt-5 space-y-3 mb-8">
                  {p.features.map((info, idx) => (
                    <div key={idx} className="flex items-start gap-2.5">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span className="text-xs text-slate-600 leading-normal">{info}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="button"
                disabled={loadingPlan !== null}
                onClick={() => handleCheckout(p.name, `${p.price}/${p.period}`, p.statusKey)}
                className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold tracking-wide transition-all ${
                  isCurrent
                    ? 'bg-slate-100 text-slate-700 cursor-default'
                    : p.statusKey === 'premium'
                      ? 'bg-emerald-600 text-white hover:bg-emerald-700 shadow-sm active:scale-95'
                      : 'bg-slate-950 text-white hover:bg-slate-800 shadow-sm active:scale-95'
                }`}
              >
                {loadingPlan === p.name ? 'Connecting...' : isCurrent ? 'Active Plan' : `Upgrade to ${p.name}`}
              </button>
            </div>
          );
        })}
      </div>

      {/* PCI Security Compliance Trust Seals */}
      <div className="mt-8 border-t border-slate-100 pt-6">
        <div className="flex flex-wrap justify-between items-center gap-4 text-slate-400">
          <div className="flex items-center gap-1.5 text-xs font-medium text-slate-500">
            <Lock className="w-4 h-4 text-emerald-600" />
            💳 PCI-Compliant 256-Bit SSL Encrypted Checkout
          </div>
          <div className="flex items-center gap-3 text-xs">
            <span className="font-semibold text-slate-500 px-2 py-1 bg-slate-100 rounded">VISA</span>
            <span className="font-semibold text-slate-500 px-2 py-1 bg-slate-100 rounded">MASTERCARD</span>
            <span className="font-semibold text-slate-500 px-2 py-1 bg-slate-100 rounded">AMEX</span>
            <span className="font-semibold text-emerald-700 px-2 py-1 bg-emerald-50 rounded">GOOGLE PAY</span>
            <span className="font-semibold text-slate-700 px-2 py-1 bg-slate-100 rounded">APPLE PAY</span>
          </div>
        </div>
      </div>

      {/* Stripe Interactive Secure Checkout Gateway Modal */}
      <StripePaymentPortal
        isOpen={isPortalOpen}
        onClose={() => setIsPortalOpen(false)}
        planName={targetPlanName}
        priceString={targetPriceString}
        planKey={targetPlanKey}
        userEmail={userEmail}
        onPaymentSuccess={(newKey) => {
          onUpdateStatus(newKey);
        }}
      />
    </div>
  );
}

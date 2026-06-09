import React, { useState } from 'react';
import { ShieldAlert, Check, HeartPulse, Shield } from 'lucide-react';

interface DisclaimerNoticeProps {
  onAccept: () => void;
}

export default function DisclaimerNotice({ onAccept }: DisclaimerNoticeProps) {
  const [agreedDisclaimer, setAgreedDisclaimer] = useState(false);
  const [agreedPrivacy, setAgreedPrivacy] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden" id="disclaimer-card">
        {/* Header Indicator */}
        <div className="bg-red-500 text-white px-6 py-4 flex items-center gap-3">
          <ShieldAlert className="w-6 h-6 animate-pulse" />
          <h2 className="text-lg font-bold tracking-tight">IMPORTANT HEALTH & PRIVACY NOTICE</h2>
        </div>

        <div className="p-6 space-y-5">
          {/* Diagnostic warning */}
          <div className="flex gap-4 p-4 bg-orange-50 rounded-xl border border-orange-100">
            <HeartPulse className="w-8 h-8 text-orange-600 shrink-0" />
            <div className="text-sm text-orange-950 space-y-1">
              <p className="font-semibold">Not a Medical Council Device</p>
              <p className="leading-relaxed">
                This application is intended for educational, wellness, and self-guided dietary tracking purposes only. It is **not** a diagnostic tool, does not prescribe medications, and cannot substitute for professional physician consultations.
              </p>
              <p className="font-semibold mt-2">
                Consult a medical doctor if your readings (such as Blood Pressure limits) remain continuously high, or before starting serious calorie deficits or surpluses.
              </p>
            </div>
          </div>

          {/* Privacy Notice GDPR / POPIA */}
          <div className="flex gap-4 p-4 bg-blue-50 rounded-xl border border-blue-100">
            <Shield className="w-8 h-8 text-blue-600 shrink-0" />
            <div className="text-sm text-blue-950 space-y-1">
              <p className="font-semibold">GDPR & POPIA Secure Standards Compliance</p>
              <p className="leading-relaxed">
                We take your biometric privacy seriously. Your custom weights, blood pressure metrics, and identity properties are encrypted locally on this sandbox domain and will never be shared with third parties without your explicit profile consent.
              </p>
            </div>
          </div>

          {/* Agree Form Checks */}
          <div className="space-y-3 pt-2">
            <label className="flex items-start gap-3 cursor-pointer group" id="check-disclaimer">
              <div className="relative pt-0.5">
                <input 
                  type="checkbox" 
                  className="sr-only" 
                  checked={agreedDisclaimer}
                  onChange={(e) => setAgreedDisclaimer(e.target.checked)}
                />
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${agreedDisclaimer ? 'bg-red-500 border-red-500' : 'border-slate-300 group-hover:border-slate-400 bg-white'}`}>
                  {agreedDisclaimer && <Check className="w-3.5 h-3.5 text-white" />}
                </div>
              </div>
              <span className="text-xs text-slate-700 leading-normal select-none">
                I acknowledge that this tracker does not provide doctor diagnoses or customized clinical remedies. I promise to seek professional care in a medical emergency.
              </span>
            </label>

            <label className="flex items-start gap-3 cursor-pointer group" id="check-privacy">
              <div className="relative pt-0.5">
                <input 
                  type="checkbox" 
                  className="sr-only" 
                  checked={agreedPrivacy}
                  onChange={(e) => setAgreedPrivacy(e.target.checked)}
                />
                <div className={`w-5 h-5 rounded border flex items-center justify-center transition-colors ${agreedPrivacy ? 'bg-blue-500 border-blue-500' : 'border-slate-300 group-hover:border-slate-400 bg-white'}`}>
                  {agreedPrivacy && <Check className="w-3.5 h-3.5 text-white" />}
                </div>
              </div>
              <span className="text-xs text-slate-700 leading-normal select-none">
                I accept the GDPR & POPIA Privacy policies. I authorize the secure storage of my blood pressure and weight indices.
              </span>
            </label>
          </div>

          {/* Accept Button */}
          <button
            type="button"
            id="btn-accept-notice"
            disabled={!agreedDisclaimer || !agreedPrivacy}
            onClick={onAccept}
            className="w-full bg-slate-900 hover:bg-slate-800 disabled:bg-slate-300 text-white py-3.5 px-4 rounded-xl font-medium transition-all shadow-md active:scale-95 disabled:pointer-events-none text-sm tracking-wide"
          >
            Agree and Access Application
          </button>
        </div>
      </div>
    </div>
  );
}

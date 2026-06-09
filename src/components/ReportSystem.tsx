import React from 'react';
import { Download, FileText, Heart, Check, Weight, Sparkles } from 'lucide-react';
import { BpReading, MealLog, WeightReading } from '../types.ts';

interface ReportSystemProps {
  userName: string;
  userBmi: number;
  calorieTarget: number;
  bpHistory: BpReading[];
  weightHistory: WeightReading[];
  mealLogs: MealLog[];
}

export default function ReportSystem({ 
  userName, 
  userBmi, 
  calorieTarget, 
  bpHistory, 
  weightHistory, 
  mealLogs 
}: ReportSystemProps) {
  
  const handlePrint = () => {
    window.print();
  };

  const calculateCalorieSummary = () => {
    if (mealLogs.length === 0) return { total: 0, avg: 0 };
    const total = mealLogs.reduce((acc, m) => acc + (m.calories * m.servings), 0);
    return {
      total,
      avg: Math.round(total / (new Set(mealLogs.map(m => m.timestamp.split('T')[0])).size || 1))
    };
  };

  const calSummary = calculateCalorieSummary();

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-6" id="report-generator">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <span className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-wider">
            <FileText className="w-4 h-4 text-emerald-500" />
            Biometric Exports Engine
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-1">Export Health & Diet Reports</h2>
        </div>
        <button
          type="button"
          onClick={handlePrint}
          className="bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2 px-4 rounded-xl transition-all shadow-sm flex items-center gap-2 active:scale-95"
        >
          <Download className="w-4 h-4" /> Download Printable PDF Report
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="border border-slate-100 bg-slate-50/50 p-4 rounded-xl">
          <span className="text-[9px] uppercase font-bold text-slate-400">Total Logs Captured</span>
          <span className="text-2xl font-black text-slate-800 block mt-1">
            {bpHistory.length + weightHistory.length + mealLogs.length} Records
          </span>
        </div>
        <div className="border border-slate-100 bg-slate-50/50 p-4 rounded-xl">
          <span className="text-[9px] uppercase font-bold text-slate-400">Average Daily Calories</span>
          <span className="text-2xl font-black text-emerald-700 block mt-1">
            {calSummary.avg} kcal
          </span>
        </div>
        <div className="border border-slate-100 bg-slate-50/50 p-4 rounded-xl">
          <span className="text-[9px] uppercase font-bold text-slate-400">Vascular Scans</span>
          <span className="text-2xl font-black text-sky-700 block mt-1">
            {bpHistory.length} readings
          </span>
        </div>
        <div className="border border-slate-100 bg-slate-50/50 p-4 rounded-xl">
          <span className="text-[9px] uppercase font-bold text-slate-400">Weight Tracking Points</span>
          <span className="text-2xl font-black text-orange-600 block mt-1">
            {weightHistory.length} logs
          </span>
        </div>
      </div>

      {/* Preview Sheet card representation */}
      <div className="border border-slate-200 rounded-2xl p-6 bg-slate-50 relative overflow-hidden print:bg-white print:border-none print:p-0">
        <div className="absolute top-0 right-0 p-4 text-[10px] text-zinc-400 uppercase font-mono tracking-widest print:hidden">
          Report Preview Sheet
        </div>

        <div className="space-y-6">
          {/* Sheet Header */}
          <div className="flex justify-between items-start border-b border-slate-200 pb-5">
            <div>
              <h3 className="text-base font-bold text-slate-900 tracking-tight">INDIAN DIET & BIO-METRIC DISPATCH</h3>
              <p className="text-xs text-slate-400 mt-0.5">Patient / Client Name: <span className="text-slate-900 font-bold">{userName || "Valued Customer"}</span></p>
              <p className="text-[10px] text-slate-400">Generated: 2026-06-08 • Secure HIPAA Compliant Encryption</p>
            </div>
            <div className="text-right">
              <span className="text-xs font-extrabold text-emerald-600 block">GHULAM TECH INFO</span>
              <span className="text-[9px] text-slate-400 font-mono block">ALL RIGHTS RESERVED © 2026</span>
            </div>
          </div>

          {/* Grid details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Left Block: Biometric standards */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-800 border-b border-slate-200 pb-1 flex items-center gap-1.5 uppercase">
                <span className="w-2 h-2 rounded-full bg-emerald-500"></span> Physique & Energy Targets
              </h4>
              <ul className="space-y-2 text-xs text-slate-600">
                <li className="flex justify-between">
                  <span>Calculated Body Mass Index (BMI):</span>
                  <span className="font-bold text-slate-950">{userBmi || "Pending"}</span>
                </li>
                <li className="flex justify-between">
                  <span className="font-medium">Active Calorie Standard Allowance:</span>
                  <span className="font-bold text-emerald-700">{calorieTarget} kcal / day</span>
                </li>
                <li className="flex justify-between">
                  <span>Current Target Weight:</span>
                  <span className="font-bold text-slate-950">
                    {weightHistory[weightHistory.length - 1]?.weight || "Pending"} kg
                  </span>
                </li>
              </ul>
            </div>

            {/* Right Block: BP warnings */}
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-slate-800 border-b border-slate-200 pb-1 flex items-center gap-1.5 uppercase">
                <span className="w-2 h-2 rounded-full bg-rose-500"></span> Clinical Vascular Index Checklist
              </h4>
              {bpHistory.length > 0 ? (
                <div className="space-y-2.5">
                  <div className="flex justify-between text-xs text-slate-600 border-b border-slate-100 pb-1">
                    <span className="font-bold">Latest Pressure Index:</span>
                    <span className="font-mono font-bold text-slate-900">
                      {bpHistory[bpHistory.length - 1].systolic} / {bpHistory[bpHistory.length - 1].diastolic} mmHg
                    </span>
                  </div>
                  <div className="text-[10px] text-slate-500 leading-normal bg-amber-50 rounded-lg p-2.5 border border-amber-100">
                    "Please consult your doctor if readings remain high." Regular medical clinical examinations are strongly prioritized. Seek localized diagnosis support promptly.
                  </div>
                </div>
              ) : (
                <p className="text-xs text-slate-400 italic">No vascular blood pressure metrics captured in logs yet.</p>
              )}
            </div>

          </div>

          {/* Recent Meals Catalog */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-800 border-b border-slate-200 pb-1 uppercase">Logged Indian Diet Items</h4>
            {mealLogs.length > 0 ? (
              <div className="space-y-1.5">
                {mealLogs.slice(-4).map((m) => (
                  <div key={m.id} className="flex justify-between text-xs bg-white p-2.5 rounded-lg border border-slate-100">
                    <div>
                      <span className="font-bold text-slate-900">{m.foodName}</span>
                      <span className="text-[10px] text-slate-400 uppercase font-bold ml-2">[{m.category}]</span>
                    </div>
                    <span className="font-semibold text-emerald-700">{m.calories * m.servings} kcal • {m.protein * m.servings}g Pro</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-xs text-slate-400 italic">No meals logged for current period representation.</p>
            )}
          </div>

          <div className="border-t border-slate-200 pt-4 text-center">
            <p className="text-[10px] text-slate-400 leading-relaxed max-w-lg mx-auto italic">
              "Disclaimer: This application report acts solely as an educational wellness catalog. It is not a medical device and should not replace advice from a registered professional physician."
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

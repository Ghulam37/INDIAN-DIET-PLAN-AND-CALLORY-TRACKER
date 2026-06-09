import React, { useState } from 'react';
import { HeartPulse, Plus, AlertTriangle, TrendingUp, Calendar, Heart } from 'lucide-react';
import { BpReading } from '../types.ts';

interface BloodPressureTrackerProps {
  history: BpReading[];
  onAddReading: (reading: Omit<BpReading, 'id' | 'timestamp'>) => void;
  onClearHistory: () => void;
}

export default function BloodPressureTracker({ history, onAddReading, onClearHistory }: BloodPressureTrackerProps) {
  const [systolic, setSystolic] = useState<number>(120);
  const [diastolic, setDiastolic] = useState<number>(80);
  const [pulse, setPulse] = useState<number>(72);
  const [activeTab, setActiveTab] = useState<'weekly' | 'monthly' | 'yearly'>('weekly');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (systolic <= 0 || diastolic <= 0 || pulse <= 0) {
      alert("Please ensure valid Blood Pressure metrics and indices.");
      return;
    }
    onAddReading({ systolic, diastolic, pulse });
    alert("Blood pressure log appended successfully.");
  };

  const getBPCategory = (sys: number, dia: number) => {
    if (sys < 120 && dia < 80) return { label: 'Normal Pressure', color: 'text-emerald-700 bg-emerald-50 border-emerald-100', warning: false };
    if ((sys >= 120 && sys < 130) && dia < 80) return { label: 'Elevated', color: 'text-amber-600 bg-amber-50 border-amber-100', warning: false };
    if ((sys >= 130 && sys < 140) || (dia >= 80 && dia < 90)) return { label: 'Hypertension Stage 1', color: 'text-orange-600 bg-orange-50 border-orange-100', warning: true };
    return { label: 'Hypertension Stage 2', color: 'text-rose-700 bg-rose-50 border-rose-100', warning: true };
  };

  const latest = history[history.length - 1];
  const lastCategory = latest ? getBPCategory(latest.systolic, latest.diastolic) : null;

  // Filter or scale mock points according to weekly, monthly or yearly views
  const trendPoints = history.slice(-10); // Grab last 10 readings for clean line visualization

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 space-y-6" id="bp-tracker-panel">
      {/* Title */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <span className="flex items-center gap-1.5 text-rose-600 text-xs font-bold uppercase tracking-wider">
            <HeartPulse className="w-4 h-4 text-rose-500 animate-pulse" />
            Vascular Health Biometrics
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-1">Blood Pressure Log & Trend Analytics</h2>
        </div>
        <div className="flex gap-1.5 bg-slate-100 p-1 rounded-xl">
          {(['weekly', 'monthly', 'yearly'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg capitalize transition-colors ${
                activeTab === tab ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Main split */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Log Form column */}
        <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-1">
            <Heart className="w-3.5 h-3.5 text-rose-500" /> Log Daily BP Reading
          </h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase flex justify-between">
                <span>Systolic (SYS) mmHg</span>
                <span className="text-rose-600 font-mono">Upper Reading</span>
              </label>
              <input
                type="number"
                min="60"
                max="250"
                value={systolic}
                onChange={(e) => setSystolic(Number(e.target.value))}
                className="w-full mt-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-950 font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500/10"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase flex justify-between">
                <span>Diastolic (DIA) mmHg</span>
                <span className="text-sky-600 font-mono">Lower Reading</span>
              </label>
              <input
                type="number"
                min="40"
                max="180"
                value={diastolic}
                onChange={(e) => setDiastolic(Number(e.target.value))}
                className="w-full mt-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-950 font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500/10"
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-slate-500 uppercase flex justify-between">
                <span>Pulse Rate (BPM)</span>
                <span className="text-emerald-600 font-mono">Beats / min</span>
              </label>
              <input
                type="number"
                min="35"
                max="220"
                value={pulse}
                onChange={(e) => setPulse(Number(e.target.value))}
                className="w-full mt-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-950 font-semibold focus:outline-none focus:ring-2 focus:ring-rose-500/10"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-rose-600 hover:bg-rose-700 text-white text-xs font-semibold py-2.5 px-4 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 active:scale-95"
            >
              <Plus className="w-4 h-4" /> Log Biometrics Reading
            </button>
          </form>

          {/* Quick Clear */}
          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="w-full text-[10px] text-slate-400 hover:text-red-500 font-semibold text-center transition-colors block pt-2 border-t border-slate-200/60"
            >
              Reset Saved Blood Pressure Logs
            </button>
          )}
        </div>

        {/* Analytics & Warning column */}
        <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Latest Registered Log</h3>
            {latest ? (
              <div className="space-y-4">
                <div className="flex justify-between items-center bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="text-center shrink-0">
                    <span className="text-3xl font-black text-rose-600 font-mono tracking-tight">{latest.systolic}</span>
                    <span className="text-[9px] text-slate-400 uppercase font-bold block">Systolic</span>
                  </div>
                  <div className="text-2xl text-slate-300 font-light font-mono animate-pulse">/</div>
                  <div className="text-center shrink-0">
                    <span className="text-3xl font-black text-slate-700 font-mono tracking-tight">{latest.diastolic}</span>
                    <span className="text-[9px] text-slate-400 uppercase font-bold block">Diastolic</span>
                  </div>
                  <div className="h-8 border-r border-slate-200"></div>
                  <div className="text-center shrink-0">
                    <span className="text-3xl font-black text-emerald-600 font-mono tracking-tight">{latest.pulse}</span>
                    <span className="text-[9px] text-slate-400 uppercase font-bold block">Pulse</span>
                  </div>
                </div>

                {lastCategory && (
                  <div className={`p-4 rounded-xl border flex flex-col gap-1 ${lastCategory.color}`}>
                    <span className="text-xs font-bold">Category: {lastCategory.label}</span>
                    <span className="text-[10px] font-medium leading-relaxed opacity-90">
                      We advise prioritizing low-sodium Indian meals. Enjoy standard Banana, whole Spinach broth, lightly boiled Broccoli, and unsalted Yogurt daily.
                    </span>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-400">No logs captured yet. Supply a reading to preview analysis metrics.</p>
            )}
          </div>

          {/* WARNING BADGE */}
          {latest && (latest.systolic >= 130 || latest.diastolic >= 80) && (
            <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-red-600 shrink-0 mt-0.5 animate-pulse" />
              <div className="text-xs text-red-950 space-y-1">
                <p className="font-bold">Medical Alert Notification</p>
                <p className="leading-relaxed">
                  "Please consult your doctor if readings remain high." Do not make clinical decisions solely based on this application dashboard.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Custom SVG Trend Graph Column */}
        <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex flex-col justify-between space-y-4">
          <div>
            <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest flex items-center justify-between">
              <span className="flex items-center gap-1.5"><TrendingUp className="w-4 h-4 text-rose-500" /> Cardiovascular Analytics</span>
              <span className="text-[10px] font-semibold text-slate-500 font-mono">Last 10 Records</span>
            </h3>
          </div>

          {/* SVG Line Chart */}
          {trendPoints.length >= 2 ? (
            <div className="relative pt-6">
              <svg className="w-full h-32 overflow-visible" viewBox="0 0 100 50" preserveAspectRatio="none">
                {/* Horizontal reference lines */}
                <line x1="0" y1="12.5" x2="100" y2="12.5" stroke="#fee2e2" strokeWidth="0.25" strokeDasharray="1,1" />
                <line x1="0" y1="25" x2="100" y2="25" stroke="#e2e8f0" strokeWidth="0.25" strokeDasharray="1,1" />
                <line x1="0" y1="37.5" x2="100" y2="37.5" stroke="#e2e8f0" strokeWidth="0.25" />

                {/* Systolic Line (Upper - Red) */}
                <polyline
                  fill="none"
                  stroke="#ef4444"
                  strokeWidth="0.75"
                  points={trendPoints.map((p, idx) => {
                    const x = (idx / (trendPoints.length - 1)) * 100;
                    // Standard scale mapping: 200 mmHg -> bottom y=0, 60 mmHg -> y=50
                    const y = 50 - ((p.systolic - 60) / 140) * 50;
                    return `${x},${y}`;
                  }).join(' ')}
                />

                {/* Diastolic Line (Lower - Blue) */}
                <polyline
                  fill="none"
                  stroke="#3b82f6"
                  strokeWidth="0.75"
                  points={trendPoints.map((p, idx) => {
                    const x = (idx / (trendPoints.length - 1)) * 100;
                    // Standard scale mapping: 140 mmHg -> y=0, 40 mmHg -> y=50
                    const y = 50 - ((p.diastolic - 40) / 100) * 50;
                    return `${x},${y}`;
                  }).join(' ')}
                />

                {/* Pulse Dots (Green) */}
                {trendPoints.map((p, idx) => {
                  const x = (idx / (trendPoints.length - 1)) * 100;
                  const y = 50 - ((p.pulse - 40) / 100) * 50;
                  return (
                    <circle key={idx} cx={x} cy={y} r="0.75" fill="#10b981" />
                  );
                })}
              </svg>

              <div className="flex justify-between text-[8px] text-slate-400 font-bold font-mono mt-2 pt-2 border-t border-slate-200">
                <span>Start ({new Date(trendPoints[0].timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })})</span>
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block"></span> SYS
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-500 inline-block"></span> DIA
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block"></span> Pulse
                </span>
                <span>End ({new Date(trendPoints[trendPoints.length - 1].timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })})</span>
              </div>
            </div>
          ) : (
            <div className="h-32 flex items-center justify-center bg-white border border-slate-150 border-dashed rounded-xl">
              <span className="text-[10px] text-slate-400 p-4 text-center">Add at least two data log metrics to generate interactive vasculary analytics line graphs.</span>
            </div>
          )}

          <div className="text-[9px] text-slate-500 leading-normal bg-amber-50 text-amber-950 p-3 rounded-lg border border-amber-100 flex gap-1.5">
            <Calendar className="w-4 h-4 shrink-0 text-amber-600" />
            <span>Weekly parameters showcase the relative fluctuations compared to the critical limits of 130/80 mmHg. Adjust salt accordingly.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

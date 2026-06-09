import React, { useState } from 'react';
import { Activity, Scale, Compass, CheckCircle2 } from 'lucide-react';

interface BmiCalculatorProps {
  onBmiCalculated: (bmi: number, calories: number) => void;
  initialWeight?: number;
  initialHeight?: number;
  initialAge?: number;
  initialGender?: 'male' | 'female' | 'other';
  initialGoal?: 'loss' | 'gain' | 'maintain';
}

export default function BmiCalculator({ 
  onBmiCalculated, 
  initialWeight = 70, 
  initialHeight = 170, 
  initialAge = 30,
  initialGender = 'male',
  initialGoal = 'loss'
}: BmiCalculatorProps) {
  const [weight, setWeight] = useState(initialWeight);
  const [height, setHeight] = useState(initialHeight);
  const [age, setAge] = useState(initialAge);
  const [gender, setGender] = useState<'male' | 'female' | 'other'>(initialGender);
  const [goal, setGoal] = useState<'loss' | 'gain' | 'maintain'>(initialGoal);
  const [activity, setActivity] = useState<'sedentary' | 'lightly_active' | 'moderately_active' | 'very_active'>('moderately_active');

  const calculateResults = () => {
    // Math logic standard BMI
    const meters = height / 100;
    const computedBmi = weight / (meters * meters);

    // Calculate Recommended Calories using Mifflin-St Jeor Equation
    let bmr = 0;
    if (gender === 'male') {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) + 5;
    } else {
      bmr = (10 * weight) + (6.25 * height) - (5 * age) - 161;
    }

    // Multiply by activity factors
    let activityMultiplier = 1.25;
    if (activity === 'sedentary') activityMultiplier = 1.2;
    if (activity === 'lightly_active') activityMultiplier = 1.375;
    if (activity === 'moderately_active') activityMultiplier = 1.55;
    if (activity === 'very_active') activityMultiplier = 1.725;

    let targetCalories = bmr * activityMultiplier;

    // Adjust for User Goal Weight loss / gains
    if (goal === 'loss') {
      targetCalories -= 400; // Calorie deficit
    } else if (goal === 'gain') {
      targetCalories += 450; // Calorie surplus
    }

    targetCalories = Math.max(1200, Math.round(targetCalories));
    return {
      bmi: Number(computedBmi.toFixed(1)),
      calories: targetCalories
    };
  };

  const results = calculateResults();

  const getBmiCategory = (bmiVal: number) => {
    if (bmiVal < 18.5) return { text: 'Underweight', color: 'text-amber-600 bg-amber-50 border-amber-100', barcolor: 'bg-amber-400' };
    if (bmiVal >= 18.5 && bmiVal < 25) return { text: 'Normal Weight Range', color: 'text-emerald-700 bg-emerald-50 border-emerald-100', barcolor: 'bg-emerald-500' };
    if (bmiVal >= 25 && bmiVal < 30) return { text: 'Overweight Range', color: 'text-orange-600 bg-orange-50 border-orange-100', barcolor: 'bg-orange-400' };
    return { text: 'Obese Range', color: 'text-red-700 bg-red-50 border-red-100', barcolor: 'bg-red-500' };
  };

  const currentCategory = getBmiCategory(results.bmi);

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100" id="bmi-calculator">
      <div className="flex items-center gap-2 text-rose-600 text-xs font-semibold uppercase tracking-wider mb-2">
        <Scale className="w-4 h-4" />
        Physique Biometrics Calculator
      </div>
      <h3 className="text-xl font-bold text-slate-900 tracking-tight mb-5">Calculate BMI & Custom Indian Calorie Target</h3>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Form panel inputs */}
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase">Weight (kg)</label>
              <input
                type="number"
                min="30"
                max="250"
                value={weight}
                onChange={(e) => setWeight(Number(e.target.value))}
                className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase">Height (cm)</label>
              <input
                type="number"
                min="100"
                max="250"
                value={height}
                onChange={(e) => setHeight(Number(e.target.value))}
                className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase">Age (years)</label>
              <input
                type="number"
                min="5"
                max="120"
                value={age}
                onChange={(e) => setAge(Number(e.target.value))}
                className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              />
            </div>
            <div>
              <label className="text-[11px] font-bold text-slate-500 uppercase">Biological Gender</label>
              <select
                value={gender}
                onChange={(e: any) => setGender(e.target.value)}
                className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1.5">Primary Target Goal</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { key: 'loss', val: 'Weight Loss' },
                { key: 'gain', val: 'Weight Gain' },
                { key: 'maintain', val: 'Maintain' },
              ].map((g) => (
                <button
                  key={g.key}
                  type="button"
                  onClick={() => setGoal(g.key as any)}
                  className={`py-2 px-3 text-xs font-medium rounded-xl border transition-all text-center ${
                    goal === g.key
                      ? 'bg-emerald-600 text-white border-emerald-600 shadow-sm'
                      : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                  }`}
                >
                  {g.val}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] font-bold text-slate-500 uppercase block mb-1">Daily Biometric Activity Level</label>
            <select
              value={activity}
              onChange={(e: any) => setActivity(e.target.value)}
              className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
            >
              <option value="sedentary">Sedentary (No Exercise, Office Desk)</option>
              <option value="lightly_active">Lightly Active (1-3 days mild walking)</option>
              <option value="moderately_active">Moderately Active (3-5 days workout/sports)</option>
              <option value="very_active">Very Active (Heavy sports, lifting, construction)</option>
            </select>
          </div>

          <button
            type="button"
            onClick={() => onBmiCalculated(results.bmi, results.calories)}
            className="w-full bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold py-3 px-4 rounded-xl transition-all shadow active:scale-95 flex items-center justify-center gap-2"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            Apply Calculated Target values to Profile
          </button>
        </div>

        {/* Results output panel visual */}
        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Your Biometric Output Results</h4>

            {/* BMI Number and badge */}
            <div className="flex items-baseline gap-3">
              <span className="text-5xl font-black text-slate-900 tracking-tight">{results.bmi}</span>
              <div className="space-y-0.5">
                <span className="text-xs font-bold text-slate-400 uppercase block">Calculated BMI</span>
                <span className={`text-[10px] font-heavy px-2 py-0.5 border rounded-full block ${currentCategory.color}`}>
                  {currentCategory.text}
                </span>
              </div>
            </div>

            {/* Progress Scale Bar Indicator */}
            <div>
              <div className="h-2 rounded-full bg-slate-200 overflow-hidden flex">
                <div style={{ width: '25%' }} className="h-full bg-amber-300"></div>
                <div style={{ width: '25%' }} className="h-full bg-emerald-500"></div>
                <div style={{ width: '25%' }} className="h-full bg-orange-400"></div>
                <div style={{ width: '25%' }} className="h-full bg-red-400"></div>
              </div>
              <div className="flex justify-between text-[10px] text-slate-400 mt-1.5 font-mono">
                <span>15.0</span>
                <span>18.5 (Normal)</span>
                <span>25.0</span>
                <span>30.0+ (Obese)</span>
              </div>
            </div>

            <hr className="border-slate-200" />

            {/* Calorie recommendation */}
            <div className="space-y-1 bg-white p-3.5 rounded-xl border border-slate-100 shadow-sm">
              <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Estimated Calorie Target</span>
              <span className="text-2xl font-black text-emerald-700 block tracking-tight">
                {results.calories} <span className="text-xs text-slate-500 font-medium">kcal/day</span>
              </span>
              <p className="text-[10px] text-slate-500 leading-relaxed font-medium">
                Tailored using Mifflin-St Jeor scales. Optimized for your standard Indian **{goal === 'loss' ? 'Weight Loss' : goal === 'gain' ? 'Weight Gain' : 'Weight Maintenance'}** diet target.
              </p>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 leading-normal flex items-start gap-1.5 mt-4">
            <Compass className="w-3.5 h-3.5 text-slate-400 shrink-0 mt-0.5" />
            <span>Note: BMI categories are general guidelines. Body composition, bone density, and muscle mass elements differ significantly across demographics.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

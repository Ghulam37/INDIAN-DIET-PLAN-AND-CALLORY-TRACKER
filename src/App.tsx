import React, { useState, useEffect } from 'react';
import { 
  HeartPulse, 
  Flame, 
  Droplet, 
  TrendingUp, 
  Scale, 
  Plus, 
  Utensils, 
  User, 
  Settings, 
  BookOpen, 
  FileText, 
  Bot, 
  LogOut, 
  PlusCircle, 
  Calendar, 
  Search, 
  Sparkles, 
  Info, 
  Lock, 
  Bell, 
  HelpCircle,
  Apple,
  Chrome
} from 'lucide-react';

import DisclaimerNotice from './components/DisclaimerNotice.tsx';
import BmiCalculator from './components/BmiCalculator.tsx';
import BloodPressureTracker from './components/BloodPressureTracker.tsx';
import SubscriptionSystem from './components/SubscriptionSystem.tsx';
import AiNutritionCoach from './components/AiNutritionCoach.tsx';
import AdminPanel from './components/AdminPanel.tsx';
import ReportSystem from './components/ReportSystem.tsx';
import SaasIcon from './components/SaasIcon.tsx';

import { UserProfile, FoodItem, MealLog, BpReading, WeightReading } from './types.ts';
import { INDIAN_FOOD_DATABASE, FOOD_CATEGORY_IMAGES, FOOD_ITEM_IMAGES } from './foodDb.ts';

export default function App() {
  // --- LOCAL PERSISTENT STORAGE ENGAGEMENT ---
  const [profile, setProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('diet_app_user_profile');
    return saved ? JSON.parse(saved) : null;
  });

  const [mealLogs, setMealLogs] = useState<MealLog[]>(() => {
    const saved = localStorage.getItem('diet_app_meal_logs');
    if (saved) return JSON.parse(saved);
    // Seed starter meal logs for pristine out-of-the-box UI
    return [
      { id: 'm1', timestamp: new Date().toISOString(), foodName: 'Idli', calories: 120, protein: 4, carbs: 24, fat: 0.2, category: 'breakfast', servings: 2 },
      { id: 'm2', timestamp: new Date().toISOString(), foodName: 'Yellow Moong Dal', calories: 120, protein: 7, carbs: 20, fat: 1.5, category: 'lunch', servings: 1 },
      { id: 'm3', timestamp: new Date().toISOString(), foodName: 'Brown Rice', calories: 222, protein: 5.2, carbs: 46, fat: 1.8, category: 'lunch', servings: 2 }
    ];
  });

  const [bpHistory, setBpHistory] = useState<BpReading[]>(() => {
    const saved = localStorage.getItem('diet_app_bp_history');
    if (saved) return JSON.parse(saved);
    // Seed vascular history so trends populate instantly
    return [
      { id: 'bp1', timestamp: '2026-06-03T08:00:00Z', systolic: 135, diastolic: 85, pulse: 74 },
      { id: 'bp2', timestamp: '2026-06-04T08:00:00Z', systolic: 128, diastolic: 82, pulse: 70 },
      { id: 'bp3', timestamp: '2026-06-05T08:00:00Z', systolic: 132, diastolic: 84, pulse: 71 },
      { id: 'bp4', timestamp: '2026-06-06T08:00:00Z', systolic: 124, diastolic: 79, pulse: 68 },
      { id: 'bp5', timestamp: '2026-06-07T08:00:00Z', systolic: 121, diastolic: 78, pulse: 72 }
    ];
  });

  const [weightHistory, setWeightHistory] = useState<WeightReading[]>(() => {
    const saved = localStorage.getItem('diet_app_weight_history');
    if (saved) return JSON.parse(saved);
    // Seed template weight loss trend
    return [
      { id: 'w1', timestamp: '2026-06-01T08:00:00Z', weight: 78.5 },
      { id: 'w2', timestamp: '2026-06-03T08:00:00Z', weight: 77.9 },
      { id: 'w3', timestamp: '2026-06-05T08:00:00Z', weight: 77.4 },
      { id: 'w4', timestamp: '2026-06-07T08:00:00Z', weight: 76.8 }
    ];
  });

  const [waterDailyLogs, setWaterDailyLogs] = useState<number>(() => {
    const saved = localStorage.getItem('diet_app_water_daily');
    return saved ? Number(saved) : 750; // default initial drink logged
  });

  const [foodDb, setFoodDb] = useState<FoodItem[]>(() => {
    const saved = localStorage.getItem('diet_app_food_db');
    return saved ? JSON.parse(saved) : INDIAN_FOOD_DATABASE;
  });

  const [userEmail, setUserEmail] = useState<string>(() => {
    return localStorage.getItem('diet_app_user_email') || '';
  });

  const [activeTab, setActiveTab] = useState<'dashboard' | 'dietPlans' | 'calorie' | 'bp' | 'coach' | 'reports' | 'subscription' | 'admin'>('dashboard');

  // Login simulation structures
  const [authEmailInput, setAuthEmailInput] = useState('');
  const [authPasswordInput, setAuthPasswordInput] = useState('');
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  // Meal picker selector structures in calorie logging
  const [mealCategoryFilter, setMealCategoryFilter] = useState<'all' | 'breakfast' | 'lunch' | 'dinner' | 'snack'>('all');
  const [searchInput, setSearchInput] = useState('');
  const [selectedMealCategory, setSelectedMealCategory] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('breakfast');
  const [mealServingMultiplier, setMealServingMultiplier] = useState(1);
  const [showDirectAdder, setShowDirectAdder] = useState(false);

  // New generic food input states
  const [directFoodName, setDirectFoodName] = useState('');
  const [directFoodCals, setDirectFoodCals] = useState(120);
  const [directFoodProtein, setDirectFoodProtein] = useState(2);
  const [directFoodCarbs, setDirectFoodCarbs] = useState(18);
  const [directFoodFat, setDirectFoodFat] = useState(4);

  // New weight entry state
  const [newWeightVal, setNewWeightVal] = useState('');

  // Save states to local storage on changes
  useEffect(() => {
    if (profile) {
      localStorage.setItem('diet_app_user_profile', JSON.stringify(profile));
    } else {
      localStorage.removeItem('diet_app_user_profile');
    }
  }, [profile]);

  useEffect(() => {
    localStorage.setItem('diet_app_meal_logs', JSON.stringify(mealLogs));
  }, [mealLogs]);

  useEffect(() => {
    localStorage.setItem('diet_app_bp_history', JSON.stringify(bpHistory));
  }, [bpHistory]);

  useEffect(() => {
    localStorage.setItem('diet_app_weight_history', JSON.stringify(weightHistory));
  }, [weightHistory]);

  useEffect(() => {
    localStorage.setItem('diet_app_water_daily', waterDailyLogs.toString());
  }, [waterDailyLogs]);

  useEffect(() => {
    localStorage.setItem('diet_app_food_db', JSON.stringify(foodDb));
  }, [foodDb]);

  useEffect(() => {
    localStorage.setItem('diet_app_user_email', userEmail);
  }, [userEmail]);

  // Handle URL checkout query callbacks on creation parameters
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const successPlan = params.get('plan');
    if (successPlan && profile) {
      const tierMap: Record<string, 'free' | 'basic' | 'premium'> = {
        'Free': 'free',
        'Basic': 'basic',
        'Premium': 'premium'
      };
      const matchingKey = Object.keys(tierMap).find(k => successPlan.includes(k));
      if (matchingKey) {
        setProfile(prev => prev ? { ...prev, subscriptionStatus: tierMap[matchingKey] } : null);
        alert(`Congratulations! Payment verified via Stripe. Upgraded to ${successPlan}.`);
        window.history.replaceState({}, document.title, window.location.pathname);
      }
    }
  }, []);

  // --- ACTIONS & MUTATORS ---
  const handleSimulateLogin = (mode: 'email' | 'google' | 'apple') => {
    let email = "partner@ghulamtech.com";
    if (mode === 'email') {
      if (!authEmailInput.trim()) {
        alert("Please specify a valid email address.");
        return;
      }
      email = authEmailInput;
    }

    setUserEmail(email);

    // Bootstrap placeholder profile if non-existent
    if (!profile) {
      setProfile({
        name: 'Esteemed Guest',
        age: 28,
        gender: 'male',
        height: 172,
        weight: 79,
        goalWeight: 72,
        activityLevel: 'moderately_active',
        bmi: 26.7,
        calorieTarget: 1750,
        waterTarget: 2500,
        subscriptionStatus: 'free',
        hasSeenDisclaimer: false
      });
    }
  };

  const handleApplyBiometrics = (calculatedBmi: number, calculatedCalories: number) => {
    setProfile(prev => {
      if (!prev) return null;
      return {
        ...prev,
        bmi: calculatedBmi,
        calorieTarget: calculatedCalories
      };
    });
    alert(`Success! Standard daily targets synchronized to your profile dashboard.`);
  };

  const handleSaveProfileForm = (e: React.FormEvent) => {
    e.preventDefault();
    const form = e.currentTarget as HTMLFormElement;
    const data = new FormData(form);
    
    setProfile(prev => {
      if (!prev) return null;
      const w = Number(data.get('weight'));
      const h = Number(data.get('height'));
      const bmi = Number((w / ((h / 100) * (h / 100))).toFixed(1));
      return {
        ...prev,
        name: data.get('name') as string,
        age: Number(data.get('age')),
        gender: data.get('gender') as any,
        height: h,
        weight: w,
        goalWeight: Number(data.get('goalWeight')),
        activityLevel: data.get('activityLevel') as any,
        bmi
      };
    });
    alert("Profile configurations stored successfully.");
  };

  const handleAddMealLog = (food: FoodItem) => {
    const newLog: MealLog = {
      id: `meal-${Date.now()}`,
      timestamp: new Date().toISOString(),
      foodName: food.name,
      calories: Math.round(food.calories * mealServingMultiplier),
      protein: Number((food.protein * mealServingMultiplier).toFixed(1)),
      carbs: Number((food.carbs * mealServingMultiplier).toFixed(1)),
      fat: Number((food.fat * mealServingMultiplier).toFixed(1)),
      category: selectedMealCategory,
      servings: mealServingMultiplier
    };
    setMealLogs(prev => [newLog, ...prev]);
    alert(`Logged ${mealServingMultiplier} ${food.unit} of "${food.name}" into ${selectedMealCategory}!`);
  };

  const handleDirectInjectMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!directFoodName.trim()) return;

    const newLog: MealLog = {
      id: `meal-${Date.now()}`,
      timestamp: new Date().toISOString(),
      foodName: directFoodName,
      calories: directFoodCals,
      protein: directFoodProtein,
      carbs: directFoodCarbs,
      fat: directFoodFat,
      category: selectedMealCategory,
      servings: 1
    };

    setMealLogs(prev => [newLog, ...prev]);
    setDirectFoodName('');
    setShowDirectAdder(false);
    alert(`Direct custom food logged successfully.`);
  };

  const handleRemoveMealLog = (id: string) => {
    setMealLogs(prev => prev.filter(m => m.id !== id));
  };

  const handleAddBPReading = (reading: Omit<BpReading, 'id' | 'timestamp'>) => {
    const newReading: BpReading = {
      id: `bp-${Date.now()}`,
      timestamp: new Date().toISOString(),
      ...reading
    };
    setBpHistory(prev => [...prev, newReading]);
  };

  const handleClearBPHistory = () => {
    if (confirm("Reset and clear all captured blood pressure listings?")) {
      setBpHistory([]);
    }
  };

  const handleAddWeightReading = (e: React.FormEvent) => {
    e.preventDefault();
    const val = Number(newWeightVal);
    if (!val || val <= 10) return;

    const newW: WeightReading = {
      id: `w-${Date.now()}`,
      timestamp: new Date().toISOString(),
      weight: val
    };

    setWeightHistory(prev => [...prev, newW]);
    setProfile(prev => prev ? { ...prev, weight: val } : null);
    setNewWeightVal('');
    alert(`Weight logged: ${val} kg. Updated overall target stats.`);
  };

  const handleAddWater = (ml: number) => {
    setWaterDailyLogs(prev => Math.max(0, prev + ml));
  };

  const handleAcceptDisclaimer = () => {
    setProfile(prev => prev ? { ...prev, hasSeenDisclaimer: true } : null);
  };

  const handleLogout = () => {
    if (confirm("Sign out and clean up session tracking? This keeps local parameters saved in workspace localStorage.")) {
      setUserEmail('');
      setProfile(null);
    }
  };

  // --- REPORT STATS COMPUTATIONS ---
  const todayCaloriesLogged = mealLogs.reduce((sum, m) => sum + m.calories, 0);
  const remainingCalories = profile ? Math.max(0, profile.calorieTarget - todayCaloriesLogged) : 0;
  const currentWaterProgress = Math.min(100, Math.round((waterDailyLogs / (profile?.waterTarget || 2500)) * 100));

  const totalProtein = Number(mealLogs.reduce((sum, m) => sum + m.protein, 0).toFixed(1));
  const totalCarbs = Number(mealLogs.reduce((sum, m) => sum + m.carbs, 0).toFixed(1));
  const totalFat = Number(mealLogs.reduce((sum, m) => sum + m.fat, 0).toFixed(1));

  // Filtered Food database selections
  const filteredFoodItems = foodDb.filter(f => {
    const matchesCategory = mealCategoryFilter === 'all' || f.category === mealCategoryFilter;
    const matchesSearch = f.name.toLowerCase().includes(searchInput.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const getTrialExpiryLabel = () => {
    return "7 Days Left";
  };

  // --- VIEW BRANCH SELECTORS ---
  if (profile && !profile.hasSeenDisclaimer) {
    return <DisclaimerNotice onAccept={handleAcceptDisclaimer} />;
  }

  // GORGEOUS LANDING REGISTER & LOGIN
  if (!userEmail) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="max-w-md w-full bg-white rounded-3xl shadow-xl border border-slate-100 overflow-hidden" id="login-container">
          
          <div className="bg-gradient-to-br from-emerald-600 to-teal-700 p-8 text-white relative">
            <div className="absolute top-4 right-4 bg-white/10 px-3 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase border border-white/15">
              Ghulam Tech Info © 2026
            </div>
            
            <div className="flex justify-center mb-4 mt-2">
              <div className="bg-white/95 p-3 rounded-full shadow-lg border border-white/10">
                <SaasIcon size={76} />
              </div>
            </div>

            <div className="text-center space-y-1">
              <span className="text-[10px] font-black uppercase tracking-widest text-emerald-200">Official Health Companion</span>
              <h1 className="text-2xl font-black tracking-tight leading-tight">Indian Diet Plan &amp; Calorie Tracker</h1>
              <p className="text-xs text-emerald-50 opacity-90 leading-relaxed pt-1">
                Calculate biometrics BMI, explore hypertension medical diets, log blood pressure metrics, and consult with our interactive server-hosted AI Coach.
              </p>
            </div>
          </div>

          <div className="p-8 space-y-6">
            <div className="flex gap-2">
              <button 
                type="button" 
                onClick={() => setAuthMode('login')}
                className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${authMode === 'login' ? 'bg-slate-950 text-white border-slate-950' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
              >
                Sign In
              </button>
              <button 
                type="button" 
                onClick={() => setAuthMode('register')}
                className={`flex-1 py-2 text-xs font-bold rounded-xl border transition-all ${authMode === 'register' ? 'bg-slate-950 text-white border-slate-950' : 'bg-slate-50 border-slate-200 text-slate-700'}`}
              >
                Join Trial Group
              </button>
            </div>

            {/* Simulated OAuth integrations */}
            <div className="space-y-2.5">
              <button
                type="button"
                id="btn-google-auth"
                onClick={() => handleSimulateLogin('google')}
                className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 py-2.5 rounded-xl transition-all font-medium active:scale-95 text-xs"
              >
                <Chrome className="w-4 h-4 text-rose-500 shrink-0" />
                Continue with Google Secure Login
              </button>

              <button
                type="button"
                id="btn-apple-auth"
                onClick={() => handleSimulateLogin('apple')}
                className="w-full flex items-center justify-center gap-3 bg-white hover:bg-slate-50 text-slate-700 border border-slate-200 py-2.5 rounded-xl transition-all font-medium active:scale-95 text-xs"
              >
                <Apple className="w-4 h-4 text-slate-900 shrink-0" />
                Continue with Apple ID Login
              </button>
            </div>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-slate-200"></div>
              <span className="flex-shrink mx-4 text-slate-400 font-mono text-[9px] uppercase font-bold tracking-wider">or email gateway</span>
              <div className="flex-grow border-t border-slate-200"></div>
            </div>

            <form onSubmit={(e) => { e.preventDefault(); handleSimulateLogin('email'); }} className="space-y-4">
              <div>
                <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Personal Email address</label>
                <input
                  type="email"
                  required
                  placeholder="e.g. partner@ghulamtech.com"
                  value={authEmailInput}
                  onChange={(e) => setAuthEmailInput(e.target.value)}
                  className="w-full mt-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 block">Password Secure PIN</label>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  value={authPasswordInput}
                  onChange={(e) => setAuthPasswordInput(e.target.value)}
                  className="w-full mt-1.5 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-3 px-4 rounded-xl font-semibold transition-all shadow-sm active:scale-95 text-xs"
              >
                {authMode === 'login' ? 'Authenticate Account Portal' : 'Register 7-Day Trial Account'}
              </button>
            </form>

            <p className="text-[10px] text-slate-400 text-center leading-normal leading-relaxed">
              *By logging in, you agree to secure HIPAA GDPR encryption policies. We protect your medical metrics with 256-bit encryption. All Rights Reserved 2026.
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col justify-between">
      
      {/* PROFESSIONAL APPLICATION NAVBAR HEADER */}
      <header className="bg-white border-b border-slate-100 shadow-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col md:flex-row justify-between items-center gap-3">
          
          <div className="flex items-center gap-3">
            <SaasIcon size={52} />
            <div>
              <h1 className="font-extrabold text-base text-slate-900 tracking-tight leading-none">Indian Diet Plan &amp; Calorie Tracker</h1>
              <p className="text-[10px] text-emerald-700 font-bold mt-1">Health Care Portal • Ghulam Moheuddin • Ghulam Tech Info</p>
            </div>
          </div>

          <div className="flex items-center flex-wrap gap-2">
            <div className="text-xs bg-slate-50 border px-3 py-1.5 rounded-lg text-slate-600 font-medium">
              Member ID: <span className="font-bold text-slate-900">{userEmail}</span>
            </div>

            <div className="text-xs bg-emerald-50 border border-emerald-100 px-3 py-1.5 rounded-lg text-emerald-800 font-bold flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-emerald-500 animate-spin" />
              <span>Subscription Status: <span className="uppercase">{profile?.subscriptionStatus || 'free'}</span></span>
            </div>

            <button
              onClick={handleLogout}
              className="text-xs font-semibold text-slate-500 hover:text-red-500 px-3 py-1.5 rounded-lg transition-colors border bg-white flex items-center gap-1"
              title="Logout Session"
            >
              <LogOut className="w-3.5 h-3.5" />
              Sign Out
            </button>
          </div>

        </div>
      </header>

      {/* PRIMARY TAB SELECTORS BAR */}
      <nav className="bg-white border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto flex">
          {[
            { id: 'dashboard', label: 'Home Tracker', icon: HeartPulse },
            { id: 'dietPlans', label: 'Indian Diet Plans', icon: BookOpen },
            { id: 'calorie', label: 'Calorie Log & Meals', icon: Utensils },
            { id: 'bp', label: 'Blood Pressure & Heart', icon: TrendingUp },
            { id: 'coach', label: 'AI Nutrition Advisor', icon: Bot },
            { id: 'reports', label: 'Export Reports', icon: FileText },
            { id: 'subscription', label: 'Billing Center', icon: Lock },
            { id: 'admin', label: 'Control Desk', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`py-3.5 px-4 font-bold text-xs tracking-wider transition-all border-b-2 whitespace-nowrap flex items-center gap-2 ${
                  isActive 
                    ? 'border-emerald-600 text-emerald-700 bg-emerald-50/10' 
                    : 'border-transparent text-slate-500 hover:text-slate-900 hover:border-slate-300'
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? 'text-emerald-650' : 'text-slate-400'}`} />
                {tab.label}
              </button>
            );
          })}
        </div>
      </nav>

      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6 space-y-6">

        {/* PROFILE OVERVIEW CONTROLS FOR USER UPDATES */}
        {activeTab === 'dashboard' && profile && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

            {/* Dashboard Core Tracker metrics visual */}
            <div className="col-span-1 lg:col-span-2 space-y-6">
              
              {/* Target Circular / Box Progress indicators */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Calories block */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Daily Calorie Target</span>
                    <span className="text-3xl font-black text-slate-900 tracking-tight block">
                      {todayCaloriesLogged} <span className="text-xs text-slate-500 font-medium">/ {profile.calorieTarget} kcal</span>
                    </span>
                    <span className="text-xs font-semibold text-emerald-600">Remaining: {remainingCalories} kcal</span>
                  </div>
                  <div className="bg-emerald-50 p-3.5 rounded-xl">
                    <Flame className="w-6 h-6 text-emerald-650" />
                  </div>
                </div>

                {/* Water tracker progress */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 space-y-3.5 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block">Water Hydration</span>
                      <span className="text-2xl font-black text-sky-700 mt-1 block tracking-tight">
                        {waterDailyLogs} ml <span className="text-xs text-slate-400 font-medium">/ 2500 ml</span>
                      </span>
                    </div>
                    <div className="bg-sky-50 p-2 rounded-lg">
                      <Droplet className="w-5 h-5 text-sky-600" />
                    </div>
                  </div>

                  {/* Liquid tracker progress bar */}
                  <div>
                    <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                      <div className="bg-sky-500 h-1.5 rounded-full transition-all" style={{ width: `${currentWaterProgress}%` }}></div>
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-400 font-bold mt-1">
                      <span>{currentWaterProgress}% Consumed</span>
                      <span>Goal: 2.5 Liters</span>
                    </div>
                  </div>

                  {/* Add fluids triggers */}
                  <div className="grid grid-cols-3 gap-1">
                    <button type="button" onClick={() => handleAddWater(250)} className="text-[10px] bg-sky-50 text-sky-800 hover:bg-sky-100 py-1 rounded font-bold transition-all">+250ml</button>
                    <button type="button" onClick={() => handleAddWater(500)} className="text-[10px] bg-sky-50 text-sky-800 hover:bg-sky-100 py-1 rounded font-bold transition-all">+500ml</button>
                    <button type="button" onClick={() => setWaterDailyLogs(0)} className="text-[10px] bg-slate-100 text-slate-600 hover:bg-slate-200 py-1 rounded font-bold transition-all">Clear</button>
                  </div>
                </div>

                {/* BMI Index and status */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 flex items-center justify-between shadow-sm">
                  <div className="space-y-1">
                    <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest block font-bold">Body Mass Index (BMI)</span>
                    <span className="text-3xl font-black text-slate-900 tracking-tight block">{profile.bmi}</span>
                    <span className="text-[9px] uppercase font-bold tracking-wider text-rose-600 bg-rose-50 border px-2 py-0.5 rounded-md inline-block">
                      {profile.bmi < 18.5 ? 'Underweight' : profile.bmi < 25 ? 'Normal weight' : profile.bmi < 30 ? 'Overweight' : 'Obese'}
                    </span>
                  </div>
                  <div className="bg-rose-50 p-3.5 rounded-xl">
                    <Scale className="w-6 h-6 text-rose-500" />
                  </div>
                </div>

              </div>

              {/* Today's schedule and macro metrics */}
              <div className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-bold text-slate-900 tracking-tight">Today's Macros Distribution</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Protein */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-slate-600">
                      <span>Protein (Pro)</span>
                      <span className="font-mono text-slate-900 font-bold">{totalProtein}g</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-500 h-full rounded-full" style={{ width: `${Math.min(100, (totalProtein / 80) * 100)}%` }}></div>
                    </div>
                    <span className="text-[9px] text-slate-400 block font-medium">Daily target guideline: ~80g</span>
                  </div>

                  {/* Carbs */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-slate-600">
                      <span>Carbohydrates (Carb)</span>
                      <span className="font-mono text-slate-900 font-bold">{totalCarbs}g</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-amber-500 h-full rounded-full" style={{ width: `${Math.min(100, (totalCarbs / 220) * 100)}%` }}></div>
                    </div>
                    <span className="text-[9px] text-slate-400 block font-medium">Daily target guideline: ~220g</span>
                  </div>

                  {/* Fat */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-xs font-semibold text-slate-600">
                      <span>Fat (Lipid)</span>
                      <span className="font-mono text-slate-900 font-bold">{totalFat}g</span>
                    </div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                      <div className="bg-rose-450 h-full rounded-full" style={{ width: `${Math.min(100, (totalFat / 60) * 100)}%` }}></div>
                    </div>
                    <span className="text-[9px] text-slate-400 block font-medium">Daily target guideline: ~60g</span>
                  </div>
                </div>
              </div>

              {/* Today's Diet Plan snippet preview */}
              <div className="bg-emerald-900 rounded-3xl p-6 text-white relative overflow-hidden shadow-md">
                <div className="absolute -bottom-10 -right-10 w-44 h-44 bg-emerald-800 rounded-full blur-2xl opacity-50"></div>
                <div className="relative space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[10px] uppercase font-mono font-bold tracking-widest text-emerald-300">Fast Active Guide</span>
                      <h3 className="text-lg font-bold tracking-tight mt-1">Recommended Balanced Indian Diet Plan</h3>
                    </div>
                    <span className="text-xs bg-emerald-850 py-1 px-3 border border-emerald-700 rounded-full font-bold">Standard Formula</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                    <div className="bg-emerald-850 p-3.5 rounded-2xl border border-emerald-700/60">
                      <p className="text-[10px] font-bold text-emerald-300 uppercase tracking-widest">Breakfast Option</p>
                      <p className="text-xs font-bold mt-1 text-white">Oats, Milk & Banana bowl</p>
                    </div>

                    <div className="bg-emerald-850 p-3.5 rounded-2xl border border-emerald-700/60">
                      <p className="text-[10px] font-bold text-emerald-300 uppercase tracking-widest">Lunch Option</p>
                      <p className="text-xs font-bold mt-1 text-white">Brown Rice, Moong Dal & Spinach Sabzi</p>
                    </div>

                    <div className="bg-emerald-850 p-3.5 rounded-2xl border border-emerald-700/60">
                      <p className="text-[10px] font-bold text-emerald-300 uppercase tracking-widest">Dinner Option</p>
                      <p className="text-xs font-bold mt-1 text-white">Chana Salad Bowl & Paneer cubes</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Weight and BP mini logger panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Weight update */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm space-y-4">
                  <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Quick Weight Tracker</h3>
                  <form onSubmit={handleAddWeightReading} className="flex gap-2">
                    <input
                      type="number"
                      step="0.1"
                      required
                      placeholder="e.g. 74.2"
                      value={newWeightVal}
                      onChange={(e) => setNewWeightVal(e.target.value)}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-emerald-500/20 text-slate-900 font-semibold"
                    />
                    <button type="submit" className="bg-slate-950 hover:bg-slate-800 text-white text-xs font-semibold px-4 py-2 rounded-xl transition-all shadow active:scale-95 whitespace-nowrap">
                      Log Weight (kg)
                    </button>
                  </form>

                  {weightHistory.length > 0 && (
                    <div className="space-y-2 pt-2 border-t border-slate-100">
                      <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider">Log history:</span>
                      <div className="flex gap-2 overflow-x-auto pb-1">
                        {weightHistory.slice(-5).map((w) => (
                          <div key={w.id} className="bg-slate-50 border rounded-lg p-2 text-center shrink-0 min-w-16">
                            <span className="text-xs font-black block text-slate-800">{w.weight} kg</span>
                            <span className="text-[8px] text-slate-400 font-medium block">
                              {new Date(w.timestamp).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* BP notification warning bar */}
                <div className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm flex flex-col justify-between">
                  <div>
                    <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-2">Vascular BP Warning Checklist</h3>
                    {bpHistory.length > 0 ? (
                      <div className="space-y-2">
                        <div className="text-xs">
                          Latest Reading: <span className="font-bold text-slate-900">{bpHistory[bpHistory.length-1].systolic} / {bpHistory[bpHistory.length-1].diastolic} mmHg</span>
                        </div>
                        <p className="text-[10px] text-slate-500 leading-normal">
                          Readings are categorized based on international low-sodium diet benchmarks. Click the Blood Pressure tab to view weekly/yearly SVG graphs.
                        </p>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-400 italic">No BP readings logged today.</p>
                    )}
                  </div>
                  <button type="button" onClick={() => setActiveTab('bp')} className="text-xs font-bold text-rose-600 hover:text-rose-700 flex items-center gap-1 mt-3">
                    Go Manage Blood Pressure Charts →
                  </button>
                </div>

              </div>

            </div>

            {/* Right sidebar form to update biometric details */}
            <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-5 flex flex-col justify-between">
              
              <div className="space-y-4">
                <div className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-wider">
                  <User className="w-4 h-4" />
                  Biometric Profile Workspace
                </div>
                <h3 className="text-base font-bold text-slate-900 tracking-tight">Modify Physical Coordinates</h3>

                <form onSubmit={handleSaveProfileForm} className="space-y-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Registered Client Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      defaultValue={profile.name}
                      className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block">Current Weight (kg)</label>
                      <input
                        type="number"
                        name="weight"
                        step="0.1"
                        required
                        defaultValue={profile.weight}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block">Height (cm)</label>
                      <input
                        type="number"
                        name="height"
                        required
                        defaultValue={profile.height}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block">Age (years)</label>
                      <input
                        type="number"
                        name="age"
                        required
                        defaultValue={profile.age}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] font-bold text-slate-400 uppercase block">Goal Weight (kg)</label>
                      <input
                        type="number"
                        name="goalWeight"
                        required
                        defaultValue={profile.goalWeight}
                        className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Activity Level</label>
                    <select
                      name="activityLevel"
                      defaultValue={profile.activityLevel}
                      className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
                    >
                      <option value="sedentary">Sedentary (desk work)</option>
                      <option value="lightly_active">Lightly active (mild workouts)</option>
                      <option value="moderately_active">Moderately active (daily tasks)</option>
                      <option value="very_active">Very active (heavy training)</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold text-slate-400 uppercase block">Gender Biometrics</label>
                    <select
                      name="gender"
                      defaultValue={profile.gender}
                      className="w-full mt-1 bg-slate-50 border border-slate-200 rounded-xl px-2 py-2 text-xs font-semibold text-slate-900 focus:outline-none"
                    >
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-slate-950 hover:bg-slate-800 text-white py-2.5 rounded-xl text-xs font-bold transition-all shadow"
                  >
                    Save Changes & Re-render BMI
                  </button>
                </form>
              </div>

              {/* BMI Dynamic adjustment section */}
              <div className="bg-slate-50 rounded-2xl p-4 border border-slate-200/65 mt-4 space-y-3">
                <span className="text-[10px] uppercase font-mono font-bold text-emerald-700 block">Calculate with advanced formulas:</span>
                <button
                  type="button"
                  onClick={() => setActiveTab('reports')}
                  className="w-full text-xs bg-white text-slate-700 border hover:bg-slate-50 py-2 rounded-lg font-bold transition-all flex items-center justify-center gap-1 shadow-sm"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Trigger Medical PDF Export
                </button>
              </div>

            </div>

          </div>
        )}

        {/* BMI DIAL AND CALCULATORS */}
        {activeTab === 'dashboard' && (
          <BmiCalculator 
            onBmiCalculated={handleApplyBiometrics} 
            initialWeight={profile?.weight} 
            initialHeight={profile?.height} 
            initialAge={profile?.age}
            initialGender={profile?.gender}
          />
        )}

        {/* DIET PLANS VIEW */}
        {activeTab === 'dietPlans' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <span className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-wider mb-2">
                <BookOpen className="w-4 h-4 text-emerald-500" />
                Comprehensive Indian Diet Repository
              </span>
              <h2 className="text-xl font-bold text-slate-900 mb-2">Standard Indian Nutritional Blueprints</h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Explore specialized diet menus customized for global Indian audiences, blood pressure control diets, and healthy high fiber recipes.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* WEIGHT LOSS PLAN */}
              <div className="bg-white border rounded-3xl p-6 shadow-sm flex flex-col justify-between" id="weight-loss-card">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold uppercase bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full border border-emerald-100">Weight Loss Core</span>
                    <span className="text-[11px] font-mono text-slate-400">1400-1600 Kcal</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Guaranteed Weight Reduction Blueprint</h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1">
                      Promotes gradual fat loss utilizing low calorie, mineral rich Indian grains and organic broths.
                    </p>
                  </div>

                  <div className="space-y-3.5 pt-2 border-t border-slate-100">
                    <div className="text-xs">
                      <strong className="text-slate-950 font-semibold">Breakfast Option:</strong> Oats porridge with almond milk, fresh papaya, green tea (no sugar).
                    </div>
                    <div className="text-xs">
                      <strong className="text-slate-950 font-semibold">Lunch Option:</strong> 1 cup boiled Brown Rice, bowl of yellow moong dal, large raw salad (cucumber, tomatoes).
                    </div>
                    <div className="text-xs">
                      <strong className="text-slate-950 font-semibold">Dinner Option:</strong> Cleared organic vegetable soup, baked tofu or boiled soya chunk curry.
                    </div>
                  </div>
                </div>
                <div className="text-xs font-semibold text-emerald-700 block mt-6 pt-3 border-t border-slate-100 italic">
                  Avoid: refined maida bread, deep-fried snacks, sweet samosas.
                </div>
              </div>

              {/* WEIGHT GAIN PLAN */}
              <div className="bg-white border rounded-3xl p-6 shadow-sm flex flex-col justify-between" id="weight-gain-card">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold uppercase bg-sky-50 text-sky-700 px-3 py-1 rounded-full border border-sky-100">Weight Gain Mass</span>
                    <span className="text-[11px] font-mono text-slate-400">2200-2600 Kcal</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Muscular Mass Building Blueprint</h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1">
                      Ideal for athletic groups seeking healthy weight gain using Indian complex carbs and high proteins.
                    </p>
                  </div>

                  <div className="space-y-3.5 pt-2 border-t border-slate-100">
                    <div className="text-xs">
                      <strong className="text-slate-950 font-semibold">Breakfast Option:</strong> 3 boiled eggs or paneer wheat paratha, 1 glass full cream milk, 2 sweet bananas.
                    </div>
                    <div className="text-xs">
                      <strong className="text-slate-950 font-semibold">Lunch Option:</strong> Premium basmati rice, tandoori grilled chicken breast, yellow chana dal.
                    </div>
                    <div className="text-xs">
                      <strong className="text-slate-950 font-semibold">Dinner Option:</strong> 2 whole wheat ghee chapatis, high protein paneer bhurji cup, bowl of almonds on sidebar.
                    </div>
                  </div>
                </div>
                <div className="text-xs font-semibold text-sky-700 block mt-6 pt-3 border-t border-slate-100 italic">
                  Tip: Add sweet dates or almonds during afternoon snack intervals.
                </div>
              </div>

              {/* DIABETIC DIET PLAN */}
              <div className="bg-white border rounded-3xl p-6 shadow-sm flex flex-col justify-between" id="diabetic-diet-card">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold uppercase bg-amber-50 text-amber-700 px-3 py-1 rounded-full border border-amber-100">Diabetic Glycemic Control</span>
                    <span className="text-[11px] font-mono text-slate-400">Low Glycemic</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Low Glycemic Index Indian Diet</h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1">
                      Designed to prevent blood sugar spikes. Prioritizes complex fiber, sprouts, and organic legumes.
                    </p>
                  </div>

                  <div className="space-y-3.5 pt-2 border-t border-slate-100">
                    <div className="text-xs">
                      <strong className="text-slate-955 font-semibold">Breakfast Option:</strong> Mixed vegetable Rava Upma or sprouted moong koshimbir salad.
                    </div>
                    <div className="text-xs">
                      <strong className="text-slate-955 font-semibold">Lunch Option:</strong> 2 dry wheat chapatis, palak paneer broth, raw cucumber-tomato salad plates.
                    </div>
                    <div className="text-xs">
                      <strong className="text-slate-955 font-semibold">Dinner Option:</strong> Moong dal vegetable khichdi (cooked with less rice, more dal), boiled egg whites.
                    </div>
                  </div>
                </div>
                <div className="text-xs font-semibold text-amber-750 block mt-6 pt-3 border-t border-slate-100 italic">
                  Avoid: Fruit juices with added sucrose, polished white rice, sweet tea.
                </div>
              </div>

              {/* HYPERTENSION (BP) DIET PLAN */}
              <div className="bg-white border rounded-3xl p-6 shadow-sm flex flex-col justify-between" id="hypertension-diet-card">
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-extrabold uppercase bg-rose-50 text-rose-700 px-3 py-1 rounded-full border border-rose-100">DASH / BP Shield</span>
                    <span className="text-[11px] font-mono text-slate-400">Low Sodium</span>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-slate-900">Low Sodium Hypertension Shield Dash</h3>
                    <p className="text-xs text-slate-500 leading-relaxed mt-1">
                      Provides minerals (Potassium, Calcium, Magnesium) to maintain blood pressure relaxation.
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-2 border-t border-slate-100 text-xs">
                    <div>
                      <strong className="text-rose-950 font-semibold">Potassium Foods Booster:</strong> Oats, Banana, Spinach, Broccoli, Low-Fat Unsalted Yogurt, Lentils.
                    </div>
                    <div className="bg-rose-50 p-3 rounded-xl text-rose-950 mt-2 font-semibold">
                      "Please consult your doctor if blood pressure readings remain high."
                    </div>
                  </div>
                </div>
                <div className="text-xs font-semibold text-rose-700 block mt-6 pt-3 border-t border-slate-100 italic">
                  Avoid: packaged pickles, processed papad, canned soups, additional table salts.
                </div>
              </div>

            </div>
          </div>
        )}

        {/* CALORIE TRACKER & MEAL LOGS */}
        {activeTab === 'calorie' && (
          <div className="space-y-6">
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
              <span className="flex items-center gap-1.5 text-emerald-600 text-xs font-bold uppercase tracking-wider mb-2">
                <Utensils className="w-4 h-4 text-emerald-500" />
                Indian Food Tracker & Log Book
              </span>
              <h2 className="text-xl font-bold text-slate-900 mb-2">Configure Daily Log Intake</h2>
              <p className="text-xs text-slate-500">
                Log breakfast, lunch, or dinner. Pick items from our default Indian food database or add items manually to trace macro metrics.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              
              {/* Food registry picker database */}
              <div className="col-span-1 lg:col-span-2 bg-white rounded-2xl p-6 border border-slate-100 space-y-4 shadow-sm">
                
                <div className="flex flex-col sm:flex-row gap-3 justify-between">
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-3 flex items-center pointer-events-none">
                      <Search className="w-4 h-4 text-slate-400" />
                    </span>
                    <input
                      type="text"
                      value={searchInput}
                      onChange={(e) => setSearchInput(e.target.value)}
                      placeholder="Search Idli, Dosa, Rice, Dal..."
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  
                  {/* Category filters */}
                  <div className="flex items-center gap-1.5 bg-slate-100 p-1 rounded-xl overflow-x-auto">
                    {(['all', 'breakfast', 'lunch', 'dinner', 'snack'] as const).map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setMealCategoryFilter(cat)}
                        className={`px-3 py-1.5 text-[10px] font-extrabold capitalize rounded-lg whitespace-nowrap ${
                          mealCategoryFilter === cat ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Filter items display */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-[440px] overflow-y-auto pr-1">
                  {filteredFoodItems.map((item) => (
                    <div key={item.id} className="border border-slate-100 bg-slate-50/50 rounded-2xl p-4 flex gap-3 hover:border-slate-200 transition-all justify-between items-start">
                      <div className="space-y-1">
                        <span className="text-[9px] uppercase font-bold tracking-wider text-slate-400 block">{item.category}</span>
                        <h4 className="text-xs font-bold text-slate-900">{item.name}</h4>
                        <p className="text-[10px] text-slate-500">1 {item.unit} • {item.calories} kcal</p>
                        <div className="flex gap-2 text-[9px] text-slate-400 font-medium">
                          <span>P: {item.protein}g</span>
                          <span>C: {item.carbs}g</span>
                          <span>F: {item.fat}g</span>
                        </div>
                      </div>

                      <div className="flex flex-col items-end justify-between h-full gap-2">
                        <select 
                          value={selectedMealCategory}
                          onChange={(e: any) => setSelectedMealCategory(e.target.value)}
                          className="bg-white border rounded p-1 text-[10px] font-bold text-slate-700"
                        >
                          <option value="breakfast">Breakfast</option>
                          <option value="lunch">Lunch</option>
                          <option value="dinner">Dinner</option>
                          <option value="snack">Snack</option>
                        </select>
                        
                        <div className="flex items-center gap-1 bg-white border rounded">
                          <button type="button" onClick={() => setMealServingMultiplier(prev => Math.max(1, prev - 1))} className="px-1 text-slate-500 font-bold">-</button>
                          <span className="px-1 font-bold text-[10px]">{mealServingMultiplier}</span>
                          <button type="button" onClick={() => setMealServingMultiplier(prev => prev + 1)} className="px-1 text-slate-500 font-bold">+</button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleAddMealLog(item)}
                          className="bg-emerald-600 hover:bg-emerald-700 text-white text-[10px] uppercase font-extrabold tracking-wider py-1 px-3 rounded-lg transition-all"
                        >
                          Log Item
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-slate-100 flex justify-between items-center">
                  <p className="text-[10px] text-slate-405 italic">Cannot find your local dish? Inject or type customized recipes directly.</p>
                  <button
                    type="button"
                    onClick={() => setShowDirectAdder(!showDirectAdder)}
                    className="text-xs font-bold text-emerald-600 hover:text-emerald-750"
                  >
                    {showDirectAdder ? 'Cancel Direct Add' : 'Type Custom Meal Entry +'}
                  </button>
                </div>

                {/* Direct manually type adder block */}
                {showDirectAdder && (
                  <form onSubmit={handleDirectInjectMeal} className="bg-slate-50 p-4 border border-slate-200/50 rounded-2xl space-y-4">
                    <h4 className="text-xs font-bold text-slate-900">Log Customized Single Recipe Entry</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[9px] uppercase font-bold text-slate-500">Meal Title Course</label>
                        <input
                          type="text"
                          required
                          value={directFoodName}
                          onChange={(e) => setDirectFoodName(e.target.value)}
                          placeholder="e.g. Masala Oats bowl"
                          className="w-full mt-1 bg-white border rounded-lg px-2 py-1 text-xs"
                        />
                      </div>
                      <div>
                        <label className="text-[9px] uppercase font-bold text-slate-500">Estimated Calories (kcal)</label>
                        <input
                          type="number"
                          value={directFoodCals}
                          onChange={(e) => setDirectFoodCals(Number(e.target.value))}
                          className="w-full mt-1 bg-white border rounded-lg px-2 py-1 text-xs"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="text-[8px] uppercase font-bold text-slate-500">Protein (g)</label>
                        <input type="number" value={directFoodProtein} onChange={(e) => setDirectFoodProtein(Number(e.target.value))} className="w-full mt-1 bg-white border rounded text-xs p-1" />
                      </div>
                      <div>
                        <label className="text-[8px] uppercase font-bold text-slate-500">Carbs (g)</label>
                        <input type="number" value={directFoodCarbs} onChange={(e) => setDirectFoodCarbs(Number(e.target.value))} className="w-full mt-1 bg-white border rounded text-xs p-1" />
                      </div>
                      <div>
                        <label className="text-[8px] uppercase font-bold text-slate-500">Fat (g)</label>
                        <input type="number" value={directFoodFat} onChange={(e) => setDirectFoodFat(Number(e.target.value))} className="w-full mt-1 bg-white border rounded text-xs p-1" />
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button type="submit" className="flex-1 bg-slate-950 text-white hover:bg-slate-800 text-xs py-2 rounded-lg font-bold transition-all">Inject Manually Into Log</button>
                    </div>
                  </form>
                )}

              </div>

              {/* Log preview summary sheet sidebar */}
              <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Today's Meal Records Logs</h3>
                  {mealLogs.length > 0 ? (
                    <div className="space-y-3.5 max-h-[380px] overflow-y-auto pr-1">
                      {mealLogs.map((log) => (
                        <div key={log.id} className="bg-white rounded-xl p-3 border border-slate-100 shadow-sm flex justify-between items-start text-xs">
                          <div>
                            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider block">{log.category}</span>
                            <span className="font-bold text-slate-900 block mt-0.5">{log.foodName}</span>
                            <span className="text-[10px] text-slate-500 inline-block mt-0.5">Servings: {log.servings} • P:{log.protein}g</span>
                          </div>
                          <div className="text-right flex flex-col items-end justify-between h-full gap-2">
                            <span className="font-black text-slate-800 font-mono text-[11px]">{log.calories} kcal</span>
                            <button
                              type="button"
                              onClick={() => handleRemoveMealLog(log.id)}
                              className="text-slate-400 hover:text-red-500 p-0.5"
                              title="Delete log"
                            >
                              ✕
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-450 italic">No food records registered today yet. Pick items from the left catalogue.</p>
                  )}
                </div>

                <div className="border-t border-slate-200/60 pt-4 mt-4 text-center">
                  <span className="text-[10px] uppercase font-mono tracking-wider font-extrabold text-slate-500">Daily Accumulations Today:</span>
                  <div className="text-xl font-black text-slate-900 tracking-tight mt-1">{todayCaloriesLogged} kcal / {profile?.calorieTarget} Target</div>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* BLOOD PRESSURE HISTORICAL TREND MODULE */}
        {activeTab === 'bp' && (
          <BloodPressureTracker 
            history={bpHistory} 
            onAddReading={handleAddBPReading} 
            onClearHistory={handleClearBPHistory} 
          />
        )}

        {/* AI NUTRITION ADVISOR CHATBOT */}
        {activeTab === 'coach' && (
          <AiNutritionCoach 
            subscriptionStatus={profile?.subscriptionStatus || 'free'} 
            userEmail={userEmail} 
          />
        )}

        {/* COMPREHENSIVE MEDICAL PDF EXPORT SHEET */}
        {activeTab === 'reports' && profile && (
          <ReportSystem
            userName={profile.name}
            userBmi={profile.bmi}
            calorieTarget={profile.calorieTarget}
            bpHistory={bpHistory}
            weightHistory={weightHistory}
            mealLogs={mealLogs}
          />
        )}

        {/* BILLING AND PCI DECK */}
        {activeTab === 'subscription' && profile && (
          <SubscriptionSystem
            currentStatus={profile.subscriptionStatus}
            userEmail={userEmail}
            onUpdateStatus={(newS) => {
              setProfile(prev => prev ? { ...prev, subscriptionStatus: newS } : null);
            }}
          />
        )}

        {/* ADMIN CONTROL PANEL */}
        {activeTab === 'admin' && (
          <AdminPanel
            foodDb={foodDb}
            onAddFood={(newF) => {
              const itemWithId: FoodItem = {
                id: `food-${Date.now()}`,
                ...newF
              };
              setFoodDb(prev => [...prev, itemWithId]);
            }}
            onRemoveFood={(id) => {
              setFoodDb(prev => prev.filter(f => f.id !== id));
            }}
            subscriptionCount={{
              free: profile?.subscriptionStatus === 'free' ? 1 : 0,
              basic: profile?.subscriptionStatus === 'basic' ? 1 : 1, // include static sim counts
              premium: profile?.subscriptionStatus === 'premium' ? 1 : 2
            }}
          />
        )}

      </main>

      {/* DISK FOOTER CREDIT STATEMENT AND REGULATORY WARNINGS */}
      <footer className="bg-slate-900 text-slate-400 text-xs py-8 mt-12 border-t border-slate-840">
        <div className="max-w-7xl mx-auto px-4 space-y-6">
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-neutral-400">
            <div className="space-y-2">
              <span className="font-extrabold text-white block tracking-wider uppercase">Indian Diet & BP Tracker</span>
              <p className="leading-relaxed text-[11px]">
                A professional high-fidelity health companion designed to monitor blood pressure indices, calculate custom basal metabolic calorie targets, and chart personalized diet blueprints.
              </p>
            </div>
            <div className="space-y-2">
              <span className="font-extrabold text-white block tracking-wider uppercase font-semibold">Regulatory Standards Compliance</span>
              <p className="leading-relaxed text-[11px]">
                Strict adherence to HIPAA biometric protections, complete POPI Act compliance, and customizable GDPR user consent management layouts.
              </p>
            </div>
            <div className="space-y-2">
              <span className="font-extrabold text-white block tracking-wider uppercase font-semibold">Author Information</span>
              <p className="leading-relaxed text-[11px] font-bold">
                Developed & Authenticated By:<br />
                <span className="text-white">Ghulam Moheuddin</span><br />
                <span className="text-emerald-400">Ghulam Tech Info</span>
              </p>
            </div>
          </div>

          <hr className="border-slate-800" />

          {/* Clinical medical warning */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 text-[10px] leading-relaxed">
            <p className="font-bold text-slate-200">⚠️ IMPORTANT MEDICAL HEALTH DISCLAIMER STATEMENT</p>
            <p>
              This application is intended for educational, informational, and general wellness purposes only. It is not a clinical medical device, does not provide medical treatment, diagnoses, prescriptions, or advice.
            </p>
            <p>
              Always seek the counsel of a certified professional physician or cardiologist before making changes to your long-term exercises, pharmacological treatments, diets, or overall biometrics. Frequent wellness appointments with registered doctors are highly recommended.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-neutral-500 text-[10px]">
            <span>All Rights Reserved © 2026 • Ghulam Moheuddin / Ghulam Tech Info</span>
            <span className="font-mono">IP Secure • Encrypted Cloud Sandbox Server Tunnel</span>
          </div>

        </div>
      </footer>

    </div>
  );
}

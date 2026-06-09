import React, { useState } from 'react';
import { Settings, Users, Database, BookOpen, AlertTriangle, Bell, DollarSign, Plus, Trash2 } from 'lucide-react';
import { FoodItem, DietPlan } from '../types.ts';

interface AdminPanelProps {
  foodDb: FoodItem[];
  onAddFood: (food: Omit<FoodItem, 'id'>) => void;
  onRemoveFood: (id: string) => void;
  subscriptionCount: { free: number; basic: number; premium: number };
}

export default function AdminPanel({ foodDb, onAddFood, onRemoveFood, subscriptionCount }: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'users' | 'dietPlans' | 'database' | 'subscriptions' | 'notifications'>('database');

  // Add customized food form state
  const [foodName, setFoodName] = useState('');
  const [foodCalories, setFoodCalories] = useState(150);
  const [foodProtein, setFoodProtein] = useState(4);
  const [foodCarbs, setFoodCarbs] = useState(20);
  const [foodFat, setFoodFat] = useState(3);
  const [foodCategory, setFoodCategory] = useState<'breakfast' | 'lunch' | 'dinner' | 'snack'>('lunch');
  const [foodUnit, setFoodUnit] = useState('bowl');

  // Simulated subscription list
  const simulatedPayments = [
    { id: 'pay_1', date: '2026-06-08', email: 'partner@ghulamtech.com', plan: 'Premium Coach', status: 'Succeeded', amount: '$14.99' },
    { id: 'pay_2', date: '2026-06-07', email: 'arjun.sharma88@gmail.com', plan: 'Basic Edition', status: 'Succeeded', amount: '$4.99' },
    { id: 'pay_3', date: '2026-06-06', email: 'priya_nutritionist@yahoo.in', plan: 'Premium Coach', status: 'Succeeded', amount: '$14.99' },
    { id: 'pay_4', date: '2026-06-04', email: 'moheuddin.ghulam@gmail.com', plan: 'Premium Coach', status: 'Succeeded', amount: '$14.99' }
  ];

  const handleCreateFood = (e: React.FormEvent) => {
    e.preventDefault();
    if (!foodName.trim()) return;
    onAddFood({
      name: foodName,
      calories: foodCalories,
      protein: foodProtein,
      carbs: foodCarbs,
      fat: foodFat,
      category: foodCategory,
      unit: foodUnit,
      servingSize: 1
    });
    setFoodName('');
    alert(`Successfully launched "${foodName}" into meal pool.`);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100" id="admin-panel-module">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-slate-100 pb-5 mb-5 gap-4">
        <div>
          <span className="flex items-center gap-1.5 text-slate-500 text-xs font-bold uppercase tracking-wider">
            <Settings className="w-4 h-4 text-emerald-600" />
            Ghulam Tech Internal Control Panel
          </span>
          <h2 className="text-xl font-bold text-slate-900 mt-1">Admin Central Control</h2>
        </div>
        <div className="flex flex-wrap gap-1 bg-slate-100 p-1 rounded-xl">
          {[
            { id: 'database', label: 'Food Registry', icon: Database },
            { id: 'users', label: 'Users Management', icon: Users },
            { id: 'subscriptions', label: 'Payments', icon: DollarSign },
            { id: 'notifications', label: 'Schedules / Alarms', icon: Bell }
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  activeTab === tab.id ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-900'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* DATABASE MANAGER */}
      {activeTab === 'database' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-4">Add Custom Indian Diet Food</h3>
              <form onSubmit={handleCreateFood} className="space-y-4">
                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase">Food / Dish Title Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Masala Oats, Moong Sprouts Salad"
                    value={foodName}
                    onChange={(e) => setFoodName(e.target.value)}
                    className="w-full mt-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Calories (kcal)</label>
                    <input
                      type="number"
                      value={foodCalories}
                      onChange={(e) => setFoodCalories(Number(e.target.value))}
                      className="w-full mt-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] font-bold text-slate-500 uppercase">Serving Unit Title</label>
                    <input
                      type="text"
                      placeholder="cup, serving, piece"
                      value={foodUnit}
                      onChange={(e) => setFoodUnit(e.target.value)}
                      className="w-full mt-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-950 focus:outline-none focus:ring-2 focus:ring-emerald-500/20"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 uppercase">Protein (g)</label>
                    <input
                      type="number"
                      value={foodProtein}
                      onChange={(e) => setFoodProtein(Number(e.target.value))}
                      className="w-full mt-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 uppercase">Carbs (g)</label>
                    <input
                      type="number"
                      value={foodCarbs}
                      onChange={(e) => setFoodCarbs(Number(e.target.value))}
                      className="w-full mt-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-950 focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] font-bold text-slate-500 uppercase">Fat (g)</label>
                    <input
                      type="number"
                      value={foodFat}
                      onChange={(e) => setFoodFat(Number(e.target.value))}
                      className="w-full mt-1 bg-white border border-slate-200 rounded-xl px-3 py-2 text-xs text-slate-950 focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-[10px] font-bold text-slate-500 uppercase block mb-1">Meal category group</label>
                  <div className="grid grid-cols-4 gap-1.5">
                    {['breakfast', 'lunch', 'dinner', 'snack'].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setFoodCategory(cat as any)}
                        className={`py-2 px-1 text-[10px] rounded-lg border capitalize font-semibold transition-all ${
                          foodCategory === cat
                            ? 'bg-emerald-600 text-white border-emerald-600'
                            : 'bg-white border-slate-200 text-slate-700 hover:bg-slate-50'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-semibold py-2.5 px-4 rounded-xl transition-all shadow-sm flex items-center justify-center gap-2 active:scale-95"
                >
                  <Plus className="w-4 h-4" /> Inject New Food Registry
                </button>
              </form>
            </div>

            {/* List and Quick Delete */}
            <div className="bg-white p-5 rounded-2xl border border-slate-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Food Registry Registry ({foodDb.length} items)</h3>
                <div className="overflow-y-auto max-h-72 divide-y divide-slate-100 pr-1">
                  {foodDb.map((item) => (
                    <div key={item.id} className="flex justify-between items-center py-2.5 text-xs">
                      <div>
                        <p className="font-bold text-slate-900">{item.name}</p>
                        <p className="text-[10px] text-slate-400 capitalize">Category: {item.category} • {item.calories} kcal</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveFood(item.id)}
                        className="text-slate-400 hover:text-red-500 p-1 rounded-lg transition-colors hover:bg-slate-50"
                        title="Remove dish"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-[10px] text-slate-400 italic mt-3 pt-3 border-t border-slate-100 text-center">
                Newly injected items will instantly map into the main Calorie Log selector.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* USERS MANAGER */}
      {activeTab === 'users' && (
        <div className="space-y-4">
          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Active Simulative Diet Members</h3>
          <div className="bg-slate-50 rounded-2xl border border-slate-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-xs text-left text-slate-600">
                <thead className="text-[10px] uppercase bg-slate-100 text-slate-500 font-bold border-b border-slate-200">
                  <tr>
                    <th scope="col" className="px-6 py-3">Member Username</th>
                    <th scope="col" className="px-6 py-3 text-center">Account Tier</th>
                    <th scope="col" className="px-6 py-3 text-center">Calculated BMI</th>
                    <th scope="col" className="px-6 py-3 text-center">Target Calorie</th>
                    <th scope="col" className="px-6 py-3 text-right">Biometric Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  <tr>
                    <td className="px-6 py-4">
                      <p className="font-bold text-slate-900">Ghulam Moheuddin</p>
                      <p className="text-[10px] text-slate-400">gulam.moheuddin@gmail.com</p>
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold px-2.5 py-1 rounded-full border border-emerald-100">Premium Owner</span>
                    </td>
                    <td className="px-6 py-4 text-center font-semibold text-slate-700">24.2 (Normal)</td>
                    <td className="px-6 py-4 text-center font-semibold text-slate-700">1,950 kcal</td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 py-1 px-2.5 rounded-full">ACTIVE</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-slate-900 font-semibold">Arjun Sharma</td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-sky-50 text-sky-800 text-[10px] font-bold px-2.5 py-1 rounded-full border border-sky-100">Basic Plan</span>
                    </td>
                    <td className="px-6 py-4 text-center font-semibold text-slate-600">26.5 (Overweight)</td>
                    <td className="px-6 py-4 text-center font-semibold text-slate-600">1,600 kcal</td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-[10px] font-semibold text-emerald-600 bg-emerald-50 py-1 px-2.5 rounded-full">ACTIVE</span>
                    </td>
                  </tr>
                  <tr>
                    <td className="px-6 py-4 text-slate-900 font-semibold">Sarah Douglas</td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-slate-100 text-slate-800 text-[10px] font-bold px-2.5 py-1 rounded-full">Free Account</span>
                    </td>
                    <td className="px-6 py-4 text-center font-semibold text-slate-600">19.0 (Normal)</td>
                    <td className="px-6 py-4 text-center font-semibold text-slate-600">2,100 kcal</td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-[10px] font-semibold text-slate-500 bg-slate-100 py-1 px-2.5 rounded-full">TRIAL DAYS ACTIVE</span>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* PAYMENTS MANAGER */}
      {activeTab === 'subscriptions' && (
        <div className="space-y-4">
          <div className="grid grid-cols-3 gap-4 mb-4">
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400">Free Trial Subscribers</span>
              <span className="text-xl font-black text-slate-800 block mt-1">{subscriptionCount.free} Users</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400">Basic Tier ($4.99)</span>
              <span className="text-xl font-black text-sky-700 block mt-1">{subscriptionCount.basic} Users</span>
            </div>
            <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
              <span className="text-[10px] uppercase font-bold text-slate-400">Premium Tier ($14.99)</span>
              <span className="text-xl font-black text-emerald-700 block mt-1">{subscriptionCount.premium} Users</span>
            </div>
          </div>

          <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest pt-2">Simulated Stripe Payment Logs</h3>
          <div className="bg-white rounded-2xl border border-slate-150 overflow-hidden">
            <table className="w-full text-xs text-left text-slate-600">
              <thead className="bg-slate-50 font-bold text-slate-500 border-b border-slate-150">
                <tr>
                  <th className="px-6 py-3">Charge ID</th>
                  <th className="px-6 py-3">Billing Target</th>
                  <th className="px-6 py-3">Edition Plan</th>
                  <th className="px-6 py-3 text-center">Network Status</th>
                  <th className="px-6 py-3 text-right">Processed Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-150 bg-white">
                {simulatedPayments.map((p) => (
                  <tr key={p.id}>
                    <td className="px-6 py-4 font-mono font-bold text-slate-500">{p.id}</td>
                    <td className="px-6 py-4 font-semibold text-slate-800">{p.email}</td>
                    <td className="px-6 py-4 text-slate-600">{p.plan}</td>
                    <td className="px-6 py-4 text-center">
                      <span className="bg-emerald-50 text-emerald-800 text-[10px] font-bold py-0.5 px-2.5 rounded-full border border-emerald-100">Authorized</span>
                    </td>
                    <td className="px-6 py-4 text-right font-bold text-slate-900">{p.amount}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* SCHEDULES & ALARMS NOTIFICATIONS */}
      {activeTab === 'notifications' && (
        <div className="space-y-4">
          <div className="bg-amber-50 rounded-xl border border-amber-100 p-4 flex gap-3 text-xs text-amber-950">
            <AlertTriangle className="w-5 h-5 text-amber-600 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">Meal & Water Schedule Logs Configuration</p>
              <p className="leading-relaxed">
                Configure local web alerts and daily device simulation routines. These trigger convenient system notification overlays at designated peak Indian digestive hours.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white border border-slate-100 rounded-2xl p-5 shadow-sm space-y-4">
              <h3 className="text-xs font-extrabold text-slate-400 uppercase tracking-widest">Active Registered Notifications</h3>
              
              <div className="space-y-3.5">
                <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-xs font-semibold">Breakfast Diet Alert</div>
                  <div className="text-xs font-mono font-bold text-slate-600 bg-white border px-2 py-1 rounded">7:00 AM</div>
                </div>
                <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-xs font-semibold">Lunch Diet Alert</div>
                  <div className="text-xs font-mono font-bold text-slate-600 bg-white border px-2 py-1 rounded">1:00 PM</div>
                </div>
                <div className="flex justify-between items-center bg-slate-50 p-3 rounded-xl border border-slate-100">
                  <div className="text-xs font-semibold">Dinner Diet Alert</div>
                  <div className="text-xs font-mono font-bold text-slate-600 bg-white border px-2 py-1 rounded">7:00 PM</div>
                </div>
                <div className="flex justify-between items-center bg-sky-50/50 p-3 rounded-xl border border-sky-100">
                  <div className="text-xs font-semibold text-sky-950">Water Intake Alert</div>
                  <div className="text-xs font-mono font-bold text-sky-700 bg-white border border-sky-100 px-2 py-1 rounded">Every 2 Hours</div>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 border border-slate-100 rounded-2xl p-5 flex flex-col justify-between">
              <div className="space-y-2">
                <h4 className="text-xs font-bold text-slate-900">Push Simulator Core Tool</h4>
                <p className="text-[11px] text-slate-500 leading-normal">
                  Pressing the button below instantly broadcasts a mock high priority browser sound & banner alert as if the calendar reached the designated time index target.
                </p>
              </div>

              <div className="space-y-2 pt-4">
                <button
                  type="button"
                  onClick={() => {
                    alert("🔔 REMINDER ALERT STUN:\n'Good Morning! Time for high protein oats broth & water hydrate. (Breakfast reminder at 7:00 AM)'");
                  }}
                  className="w-full bg-slate-950 hover:bg-slate-800 text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow active:scale-95"
                >
                  Trigger Breakfast Notification
                </button>
                <button
                  type="button"
                  onClick={() => {
                    alert("🔔 WATER REMINDER ALERT:\n'Hydration Checklist! Grab a fresh 350ml glass of pure water. Limit your cardiovascular BP spikes.'");
                  }}
                  className="w-full bg-sky-650 hover:bg-sky-700 text-white text-xs font-bold py-2.5 rounded-xl transition-all shadow active:scale-95"
                >
                  Trigger Water Notification
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

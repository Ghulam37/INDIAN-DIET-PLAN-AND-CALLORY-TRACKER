import React, { useState, useEffect, useRef } from 'react';
import { Send, ArrowRight, Sparkles, Brain, Bot, HeartPulse, User } from 'lucide-react';
import { Message } from '../types.ts';

interface AiNutritionCoachProps {
  subscriptionStatus: 'free' | 'basic' | 'premium';
  userEmail: string;
}

export default function AiNutritionCoach({ subscriptionStatus, userEmail }: AiNutritionCoachProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      sender: 'coach',
      text: "Namaste! I am your interactive AI Nutrition Coach. How can I assist you with your Indian diet choices, water intake routines, or blood pressure concerns today?\n\nIf you have particular ailments, try asking: 'I have high BP' or 'Give me a low-sodium hypertension menu.'",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (textToSend?: string) => {
    const rawText = textToSend || inputText;
    if (!rawText.trim()) return;

    if (subscriptionStatus === 'free') {
      alert("AI Nutrition Coach is a Premium Feature. Please upgrade to Basic or Premium levels inside the subscription page to unlock full interactive dynamic coaching!");
      return;
    }

    const newUserMsg: Message = {
      id: `msg-${Date.now()}-user`,
      sender: 'user',
      text: rawText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, newUserMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      const chatPayload = {
        messages: [...messages, newUserMsg].map(m => ({ sender: m.sender, text: m.text })),
        userEmail
      };

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(chatPayload)
      });
      const data = await response.json();

      setIsTyping(false);
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}-coach`,
          sender: 'coach',
          text: data.text || "I apologize, I count not construct a response at this time. Please check your network connection.",
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } catch (err) {
      console.error(err);
      setIsTyping(false);
      // Hardcoded offline guide trigger:
      let backupAnswer = "I'm currently running in stable offline simulator mode:\n\nIf you have high BP, please **reduce sodium intake** immediately. Eat more potassium rich foods like **Bananas, Spinach, Broccoli, and Yogurt**. Hydrate with at least 2.5L daily, and consult your professional healthcare physician.\n\n*Disclaimer: For educational wellness use only. Please contact your local diagnostic clinics regularly.*";
      setMessages((prev) => [
        ...prev,
        {
          id: `msg-${Date.now()}-coach`,
          text: backupAnswer,
          sender: 'coach',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    }
  };

  const samplePrompts = [
    "I have high BP.",
    "Healthy Indian breakfast option for weight loss?",
    "Suggest a simple low-sugar diabetic dinner",
    "How does 2.5 liters of water helper hypertension?"
  ];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm flex flex-col overflow-hidden h-[620px]" id="ai-coach-module">
      {/* Banner / Header */}
      <div className="bg-gradient-to-r from-emerald-600 to-sky-600 p-4 text-white flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 p-2 rounded-xl">
            <Bot className="w-5 h-5 text-white" />
          </div>
          <div>
            <h3 className="font-bold text-sm tracking-tight flex items-center gap-1.5">
              AI Nutrition Coach
              <span className="bg-emerald-400 text-emerald-950 font-black text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded-full">
                Active Client
              </span>
            </h3>
            <p className="text-[11px] text-emerald-50 opacity-90">Personalized Indian nutrition insights</p>
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs bg-black/10 px-3 py-1.5 rounded-lg border border-white/10">
          <Brain className="w-3.5 h-3.5 text-emerald-300" />
          <span>Gemini 3.5 Engine</span>
        </div>
      </div>

      {subStatusWarning(subscriptionStatus)}

      {/* Messages viewport */}
      <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
        {messages.map((m) => {
          const isUser = m.sender === 'user';
          return (
            <div key={m.id} className={`flex gap-3 max-w-[85%] ${isUser ? 'ml-auto flex-row-reverse' : ''}`}>
              <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${isUser ? 'bg-sky-600 text-white' : 'bg-emerald-600 text-white'}`}>
                {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
              </div>
              <div className="space-y-1">
                <div className={`p-3.5 rounded-2xl text-xs leading-relaxed whitespace-pre-line shadow-sm border ${
                  isUser 
                    ? 'bg-sky-600 text-white border-sky-700 rounded-tr-none' 
                    : 'bg-white text-slate-800 border-slate-100 rounded-tl-none'
                }`}>
                  {m.text}
                </div>
                <span className={`text-[10px] text-slate-400 block ${isUser ? 'text-right' : ''}`}>{m.timestamp}</span>
              </div>
            </div>
          );
        })}

        {isTyping && (
          <div className="flex gap-3 max-w-[85%]">
            <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
              <Bot className="w-4 h-4" />
            </div>
            <div className="p-3 bg-white border border-slate-100 rounded-2xl rounded-tl-none flex items-center gap-1">
              <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
              <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
              <div className="w-1.5 h-1.5 bg-emerald-600 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
            </div>
          </div>
        )}
        <div ref={scrollRef} />
      </div>

      {/* Suggested Fast Prompts & Form Input relative container */}
      <div className="relative">
        {subscriptionStatus === 'free' && (
          <div className="absolute inset-0 bg-slate-900/10 backdrop-blur-[2px] z-10 flex flex-col items-center justify-center p-4 text-center">
            <div className="bg-white/95 border border-slate-200 shadow-xl rounded-2xl p-4 max-w-sm space-y-2.5 animate-fade-in-up">
              <div className="mx-auto bg-amber-50 rounded-full w-10 h-10 flex items-center justify-center border border-amber-200">
                <Lock className="w-5 h-5 text-amber-600 animate-pulse" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold text-slate-900 uppercase tracking-tight">AI Nutrition Advisor is Locked</h4>
                <p className="text-[10px] text-slate-500 leading-normal mt-1">
                  Active intelligent chat requires a premium plan. Tap the <strong className="text-emerald-700">Sub / Billing</strong> dashboard tab in the main header to unlock instant Gemini coaching!
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Suggested Fast Prompts */}
        <div className="p-3 border-t border-slate-100 bg-white">
          <span className="text-[10px] text-slate-400 uppercase font-bold tracking-wider block mb-2">Fast Suggested Queries:</span>
          <div className="flex flex-wrap gap-2">
            {samplePrompts.map((p, i) => (
              <button
                key={i}
                type="button"
                onClick={() => {
                  if (subscriptionStatus !== 'free') {
                    handleSend(p);
                  }
                }}
                disabled={subscriptionStatus === 'free'}
                className="text-[11px] text-slate-700 bg-slate-50 border border-slate-200 hover:bg-slate-100 px-3 py-1.5 rounded-full transition-colors active:scale-95 text-left disabled:opacity-55"
              >
                {p}
              </button>
            ))}
          </div>
        </div>

        {/* Form Input */}
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="p-3.5 border-t border-slate-100 bg-slate-50 flex gap-2"
        >
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={subscriptionStatus === 'free' ? "Subscription upgrade required..." : "Ask your Indian Nutrition Advisor any food or high blood pressure questions..."}
            disabled={subscriptionStatus === 'free'}
            className="flex-1 bg-white border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-600 disabled:bg-slate-100 disabled:text-slate-400"
          />
          <button
            type="submit"
            disabled={subscriptionStatus === 'free' || !inputText.trim() || isTyping}
            className="bg-emerald-600 text-white hover:bg-emerald-700 p-2.5 rounded-xl transition-all font-medium flex items-center justify-center active:scale-95 disabled:bg-slate-200 disabled:pointer-events-none"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

function subStatusWarning(status: 'free' | 'basic' | 'premium') {
  if (status !== 'free') return null;
  return (
    <div className="bg-amber-50 border-b border-amber-100 px-4 py-2 flex items-center justify-between text-xs text-amber-900">
      <span className="flex items-center gap-1.5 font-medium">
        <HeartPulse className="w-4 h-4 text-amber-600" />
        AI Coach Advisor is exclusive to Premium or Basic tiers.
      </span>
      <span className="text-[10px] bg-amber-200 border border-amber-300 font-bold px-1.5 py-0.5 rounded">Locked</span>
    </div>
  );
}

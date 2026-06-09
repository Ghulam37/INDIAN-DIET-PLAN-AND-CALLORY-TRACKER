import React from 'react';

interface SaasIconProps {
  size?: number;
  className?: string;
  showText?: boolean;
}

export default function SaasIcon({ size = 48, className = '', showText = false }: SaasIconProps) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 select-none animate-fade-in"
      >
        {/* Chakra/Sun Grid Background (Traditional Spokes) */}
        <circle cx="50" cy="50" r="45" fill="none" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="3 3" />
        <g opacity="0.3">
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i * 30 * Math.PI) / 180;
            const x2 = 50 + 40 * Math.cos(angle);
            const y2 = 50 + 40 * Math.sin(angle);
            return (
              <line
                key={i}
                x1="50"
                y1="50"
                x2={x2}
                y2={y2}
                stroke="#10B981"
                strokeWidth="0.5"
              />
            );
          })}
        </g>

        {/* Ashoka-inspired semi circle pattern upper background */}
        <path
          d="M 15 50 A 35 35 0 0 1 85 50"
          stroke="#1E293B"
          strokeWidth="3"
          strokeDasharray="4 2"
          fill="none"
        />

        {/* The Main Thali Plate Circle */}
        <circle cx="45" cy="55" r="28" fill="#065F46" stroke="#047857" strokeWidth="2.5" />
        <circle cx="45" cy="55" r="25" fill="#14532D" />

        {/* Inner Plate Dividers / Partition Lines */}
        <path d="M 45 55 L 45 80" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
        <path d="M 45 55 L 23 65" stroke="#047857" strokeWidth="2" strokeLinecap="round" />
        <path d="M 45 55 L 67 65" stroke="#047857" strokeWidth="2" strokeLinecap="round" />

        {/* Bowl 1: Basmati Rice (White grains inside small bowl) */}
        <circle cx="34" cy="46" r="8" fill="#111827" stroke="#34D399" strokeWidth="1" />
        <ellipse cx="34" cy="46" rx="6" ry="5" fill="#F9FAFB" />
        {/* Grain textures */}
        <circle cx="32" cy="44" r="0.7" fill="#D1D5DB" />
        <circle cx="35" cy="45" r="0.7" fill="#D1D5DB" />
        <circle cx="33" cy="47" r="0.7" fill="#D1D5DB" />
        <circle cx="36" cy="43" r="0.7" fill="#D1D5DB" />
        <circle cx="32" cy="46" r="0.7" fill="#F3F4F6" />
        <circle cx="35" cy="48" r="0.7" fill="#F3F4F6" />

        {/* Bowl 2: Indian Dal / Curry (Golden Yellow/Green Soup bowl) */}
        <circle cx="50" cy="45" r="8" fill="#111827" stroke="#34D399" strokeWidth="1" />
        <circle cx="50" cy="45" r="6" fill="#D97706" /> {/* Saffron curry background */}
        <path d="M 46 44 Q 50 48 54 44" stroke="#FBBF24" strokeWidth="1" fill="none" />
        <circle cx="48" cy="44" r="1" fill="#F59E0B" />
        <circle cx="52" cy="46" r="1.2" fill="#047857" /> {/* Coriander leaf garnish */}

        {/* Beautiful Roti / Chapati (Spotted flatbread overlaying plate edge) */}
        <g transform="translate(-1, 0)">
          <ellipse cx="54" cy="65" rx="11" ry="7" fill="#FEE2E2" stroke="#B45309" strokeWidth="1" />
          <path d="M 47 62 Q 54 67 61 63" fill="#FEF3C7" opacity="0.8" />
          {/* Flatbread spots */}
          <circle cx="47" cy="64" r="0.8" fill="#78350F" />
          <circle cx="51" cy="67" r="1" fill="#78350F" />
          <circle cx="56" cy="63" r="1.2" fill="#78350F" />
          <circle cx="53" cy="65" r="0.6" fill="#78350F" />
          <circle cx="59" cy="66" r="0.9" fill="#78350F" />
        </g>

        {/* Holy Basil/Neem Leaf Garnish At the Top */}
        <g transform="translate(45, 23) scale(0.9)">
          {/* Middle Leaf */}
          <path d="M 0 0 C -4 -6 0 -12 0 -12 C 0 -12 4 -6 0 0 Z" fill="#10B981" />
          {/* Left Leaf */}
          <path d="M 0 0 C -6 -3 -10 -6 -8 -9 C -6 -12 -1 -6 0 0 Z" fill="#047857" />
          {/* Right Leaf */}
          <path d="M 0 0 C 6 -3 10 -6 8 -9 C 6 -12 1 -6 0 0 Z" fill="#059669" />
        </g>

        {/* Fork on Left Margin of Plate */}
        <g transform="translate(18, 52) scale(0.95)">
          {/* Handle */}
          <rect x="0" y="8" width="1.8" height="24" rx="0.9" fill="#1E293B" />
          {/* Base Head */}
          <path d="M -1.5 0 L 3.5 0 L 3.5 8 A 2.5 2.5 0 0 1 -1.5 8 Z" fill="#1E293B" />
          {/* Tines */}
          <rect x="-1.5" y="-5" width="0.8" height="6" rx="0.4" fill="#1E293B" />
          <rect x="0" y="-5" width="0.8" height="6" rx="0.4" fill="#1E293B" />
          <rect x="1.5" y="-5" width="0.8" height="6" rx="0.4" fill="#1E293B" />
          <rect x="3" y="-5" width="0.8" height="6" rx="0.4" fill="#1E293B" />
        </g>

        {/* Health Tracker Clipboard On the Right of Plate */}
        <g transform="translate(64, 42)">
          {/* Board */}
          <rect x="0" y="2" width="22" height="28" rx="3" fill="#1F2937" stroke="#374151" strokeWidth="1" />
          {/* Inner green chart background screen */}
          <rect x="2" y="5" width="18" height="22" rx="2" fill="#065F46" />
          {/* Clip Top */}
          <path d="M 7 2 L 15 2 L 14 0 L 8 0 Z" fill="#D1D5DB" />
          <circle cx="11" cy="-1" r="1.5" stroke="#D1D5DB" strokeWidth="1" fill="#1F2937" />

          {/* Calorie Text "1200 CAL" */}
          <text x="11" y="11" fill="#FFFFFF" fontSize="4.5" fontWeight="900" textAnchor="middle" fontFamily="sans-serif">1200</text>
          <text x="11" y="15" fill="#34D399" fontSize="3" fontWeight="800" textAnchor="middle" fontFamily="sans-serif">CAL</text>

          {/* Mini Bar Chart representation underneath */}
          <line x1="4" y1="23" x2="18" y2="23" stroke="#047857" strokeWidth="0.8" />
          <rect x="5" y="20" width="2" height="3" fill="#34D399" rx="0.3" />
          <rect x="8" y="18" width="2" height="5" fill="#34D399" rx="0.3" />
          <rect x="11" y="19" width="2" height="4" fill="#34D399" rx="0.3" />
          <rect x="14" y="16" width="2" height="7" fill="#10B981" rx="0.3" />

          {/* Checkmark Indicator Overlay Badging */}
          <g transform="translate(19, 13)">
            <circle cx="0" cy="0" r="5" fill="#000000" stroke="#FFFFFF" strokeWidth="0.8" />
            <circle cx="0" cy="0" r="4.2" fill="#10B981" />
            {/* Tick Symbol */}
            <path d="M -2 0 L -0.5 1.5 L 2 -1.5" stroke="#FFFFFF" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          </g>
        </g>
      </svg>
      {showText && (
        <div className="flex flex-col text-left">
          <span className="font-black text-slate-900 leading-none tracking-tight text-base">
            Indian Diet Plan
          </span>
          <span className="text-[10px] uppercase font-bold text-emerald-600 tracking-wider mt-0.5">
            &amp; Calorie Tracker
          </span>
        </div>
      )}
    </div>
  );
}

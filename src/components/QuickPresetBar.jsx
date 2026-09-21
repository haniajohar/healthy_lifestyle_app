import React from 'react';
import { Sparkles, Navigation, User, MapPin } from 'lucide-react';

export const PRESET_PROFILES = [
  {
    label: '👨 28y Brother • Cairo (Warm 32°C)',
    profile: { age: 28, gender: 'male', city: 'Cairo', country: 'Egypt', lat: 30.0444, lon: 31.2357 }
  },
  {
    label: '👩 24y Sister • London (Cool 16°C)',
    profile: { age: 24, gender: 'female', city: 'London', country: 'United Kingdom', lat: 51.5074, lon: -0.1278 }
  },
  {
    label: '👴 65y Elder • Dubai (Desert 38°C)',
    profile: { age: 65, gender: 'male', city: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lon: 55.2708 }
  },
  {
    label: '👦 17y Student • New York (Mild 20°C)',
    profile: { age: 17, gender: 'male', city: 'New York', country: 'United States', lat: 40.7128, lon: -74.0060 }
  }
];

export default function QuickPresetBar({ currentProfile, onSelectPreset, onOpenCustomModal }) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-3.5 rounded-2xl bg-slate-900/80 border border-white/10">
      
      <div className="flex items-center space-x-2 text-xs text-slate-400">
        <Sparkles className="w-3.5 h-3.5 text-amber-400 shrink-0" />
        <span className="font-semibold text-slate-300">Quick Test Profiles:</span>
      </div>

      {/* Preset Chips */}
      <div className="flex overflow-x-auto no-scrollbar gap-1.5 flex-1 max-w-3xl">
        {PRESET_PROFILES.map((preset, idx) => {
          const isSelected = currentProfile.city === preset.profile.city && currentProfile.age === preset.profile.age && currentProfile.gender === preset.profile.gender;

          return (
            <button
              key={idx}
              onClick={() => onSelectPreset(preset.profile)}
              className={`px-3 py-1 rounded-xl text-xs whitespace-nowrap border transition-all ${
                isSelected
                  ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200 font-bold shadow-inner'
                  : 'bg-slate-950/60 border-white/5 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Custom Button */}
      <button
        onClick={onOpenCustomModal}
        className="text-xs px-3 py-1 rounded-xl bg-emerald-600/20 hover:bg-emerald-600/40 border border-emerald-500/40 text-emerald-300 font-medium whitespace-nowrap self-start sm:self-auto transition-all"
      >
        Set My Custom Area ✎
      </button>

    </div>
  );
}

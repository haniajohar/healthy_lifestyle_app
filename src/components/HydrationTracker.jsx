import React, { useState, useEffect } from 'react';
import { 
  Droplets, 
  Plus, 
  RotateCcw, 
  Sparkles, 
  CheckCircle2, 
  Info, 
  AlertCircle 
} from 'lucide-react';

export default function HydrationTracker({ targetLiters = 3.5, weather, profile }) {
  const targetMl = Math.round(parseFloat(targetLiters) * 1000);
  
  const [consumedMl, setConsumedMl] = useState(() => {
    const saved = localStorage.getItem('mizan_hydration_ml');
    return saved ? parseInt(saved, 10) : 750;
  });

  const [showRuleTip, setShowRuleTip] = useState(false);

  useEffect(() => {
    localStorage.setItem('mizan_hydration_ml', consumedMl.toString());
  }, [consumedMl]);

  const addWater = (amount) => {
    const newTotal = Math.min(consumedMl + amount, targetMl + 1000);
    setConsumedMl(newTotal);

    if (newTotal >= targetMl && consumedMl < targetMl && window.confetti) {
      window.confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 }
      });
    }
  };

  const resetWater = () => {
    setConsumedMl(0);
  };

  const progressPercent = Math.min(100, Math.round((consumedMl / targetMl) * 100));

  return (
    <div className="glass-panel glass-panel-hover rounded-3xl p-6 relative overflow-hidden border border-cyan-500/20">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2 text-xs uppercase tracking-wider text-cyan-400 font-semibold">
            <Droplets className="w-4 h-4 text-cyan-400 animate-pulse" />
            <span>Interactive Hydration Log</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1 flex items-center space-x-2">
            <span>Daily Fluid Balance: </span>
            <span className="text-cyan-300">{(consumedMl / 1000).toFixed(2)}L</span>
            <span className="text-xs text-slate-400 font-normal">/ {targetLiters}L Target</span>
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Calibrated for {profile.gender === 'female' ? 'female' : 'male'} physiology in {weather.temperature}°C {weather.conditionText.toLowerCase()} climate.
          </p>
        </div>

        {/* Quick Reset */}
        <button
          onClick={resetWater}
          className="self-start sm:self-auto flex items-center space-x-1.5 text-xs text-slate-400 hover:text-slate-200 transition-colors p-1"
          title="Reset hydration"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Log</span>
        </button>
      </div>

      {/* Main Hydration Visualizer Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mt-6 items-center">
        
        {/* Animated Visual Vessel (4 columns) */}
        <div className="md:col-span-4 flex flex-col items-center justify-center">
          <div className="relative w-28 h-44 rounded-3xl border-2 border-cyan-400/40 bg-slate-900/80 p-1.5 overflow-hidden shadow-glow-emerald flex flex-col justify-end">
            
            {/* Fluid Filling */}
            <div 
              className="w-full bg-gradient-to-t from-cyan-600 via-teal-500 to-cyan-400 rounded-2xl transition-all duration-700 relative flex items-center justify-center shadow-inner"
              style={{ height: `${Math.max(8, progressPercent)}%` }}
            >
              {/* Bubble particles */}
              <div className="absolute top-1 w-2 h-2 rounded-full bg-white/40 animate-ping" />
              <div className="absolute bottom-2 left-3 w-1.5 h-1.5 rounded-full bg-white/30 animate-pulse" />
              
              <span className="text-xs font-black text-slate-950 px-1.5 py-0.5 bg-white/80 rounded-md shadow-sm">
                {progressPercent}%
              </span>
            </div>

            {/* Measurement Graduations on Vessel Side */}
            <div className="absolute right-2 top-4 bottom-4 flex flex-col justify-between text-[8px] text-slate-500 font-mono pointer-events-none">
              <span>{targetLiters}L</span>
              <span>{(targetLiters * 0.75).toFixed(1)}L</span>
              <span>{(targetLiters * 0.5).toFixed(1)}L</span>
              <span>{(targetLiters * 0.25).toFixed(1)}L</span>
            </div>
          </div>
          
          <span className="text-[11px] text-slate-400 mt-2 font-medium">
            {consumedMl >= targetMl ? '🎉 Target Achieved!' : `${targetMl - consumedMl}ml remaining today`}
          </span>
        </div>

        {/* Quick Log Buttons & Sunnah Protocol (8 columns) */}
        <div className="md:col-span-8 space-y-4">
          
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-2.5">
            <button
              onClick={() => addWater(250)}
              className="flex-1 min-w-[130px] py-3 px-4 rounded-2xl bg-cyan-600/25 hover:bg-cyan-600/40 border border-cyan-500/40 text-cyan-200 text-xs sm:text-sm font-bold flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-4 h-4 text-cyan-300" />
              <span>+250ml (Glass)</span>
            </button>

            <button
              onClick={() => addWater(500)}
              className="flex-1 min-w-[130px] py-3 px-4 rounded-2xl bg-teal-600/25 hover:bg-teal-600/40 border border-teal-500/40 text-teal-200 text-xs sm:text-sm font-bold flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Plus className="w-4 h-4 text-teal-300" />
              <span>+500ml (Bottle)</span>
            </button>
          </div>

          {/* Sunnah Rule Card */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Prophetic Seated Hydration Protocol</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-semibold">
                3-Breaths Rule
              </span>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed">
              Always sit down before drinking. Take 3 separate sips with deliberate pauses. Avoid gulping chilled ice water in high heat.
            </p>

            <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-cyan-300">
              <span>Scientific advantage:</span>
              <span className="text-slate-300 italic">Prevents sudden vagus nerve shock & optimizes renal glomerular absorption.</span>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}

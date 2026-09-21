import React, { useState, useEffect } from 'react';
import { 
  Clock, 
  Sparkles, 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  Sun, 
  Moon, 
  Activity 
} from 'lucide-react';

export default function CurrentPhaseCard({ 
  schedule = [], 
  onToggleScheduleItem, 
  completedIds = [],
  onOpenBioHack,
  onOpenBiomechanics
}) {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Format time as hh:mm:ss AM/PM
  const timeString = currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const currentHours = currentTime.getHours();

  // Find active schedule phase based on hour
  let activePhaseIndex = 0;
  if (currentHours >= 4 && currentHours < 6) activePhaseIndex = 0; // Dawn
  else if (currentHours >= 6 && currentHours < 8) activePhaseIndex = 1; // Morning Walk
  else if (currentHours >= 8 && currentHours < 12) activePhaseIndex = 2; // Morning Fuel
  else if (currentHours >= 12 && currentHours < 13) activePhaseIndex = 3; // Midday Lunch
  else if (currentHours >= 13 && currentHours < 15) activePhaseIndex = 4; // Midday Nap
  else if (currentHours >= 15 && currentHours < 18) activePhaseIndex = 5; // Afternoon Movement
  else if (currentHours >= 18 && currentHours < 20) activePhaseIndex = 6; // Sunset Dining
  else if (currentHours >= 20 && currentHours < 22) activePhaseIndex = 7; // Night Reset
  else activePhaseIndex = 8; // Restorative Sleep

  const activeItem = schedule[activePhaseIndex] || schedule[0];
  const nextItem = schedule[(activePhaseIndex + 1) % schedule.length];
  const isDone = activeItem && completedIds.includes(activeItem.id);

  const handleMarkDone = () => {
    if (!activeItem) return;
    onToggleScheduleItem(activeItem.id);
    if (!isDone && window.confetti) {
      window.confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.5 }
      });
    }
  };

  if (!activeItem) return null;

  return (
    <div className="glass-panel rounded-3xl p-6 relative overflow-hidden border border-emerald-500/40 shadow-glow-emerald bg-gradient-to-r from-emerald-950/50 via-slate-900 to-slate-950">
      
      {/* Decorative ambient background orb */}
      <div className="absolute top-0 right-0 w-56 h-56 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
        
        {/* Left Section: Live Active Indicator */}
        <div className="space-y-3 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 text-xs font-bold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              <span>HAPPENING RIGHT NOW</span>
            </span>

            <span className="font-mono text-xs text-slate-300 px-2.5 py-1 rounded-lg bg-slate-900/80 border border-white/10">
              Local Time: <strong className="text-white">{timeString}</strong>
            </span>

            <span className="text-[11px] text-amber-300 font-semibold bg-amber-500/15 px-2.5 py-1 rounded-lg border border-amber-500/30">
              {activeItem.periodTag}
            </span>
          </div>

          <div>
            <h2 className="text-xl sm:text-2xl font-extrabold text-white tracking-tight">
              {activeItem.title}
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed max-w-2xl">
              {activeItem.userGuidance}
            </p>
          </div>

          {/* Micro Rules */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <div className="text-[11px] text-emerald-300 bg-emerald-950/60 px-3 py-1 rounded-xl border border-emerald-500/20">
              <strong>Islamic Rule: </strong>
              <span className="text-slate-200">{activeItem.islamicRule.slice(0, 70)}...</span>
            </div>
          </div>
        </div>

        {/* Right Section: Action Controls */}
        <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 shrink-0 self-start lg:self-center">
          
          {/* Complete Now Button */}
          <button
            onClick={handleMarkDone}
            className={`py-2.5 px-5 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center space-x-2 transition-all transform hover:scale-[1.02] active:scale-[0.98] ${
              isDone
                ? 'bg-emerald-700 text-white shadow-glow-emerald'
                : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-glow-emerald'
            }`}
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{isDone ? '✓ Completed for this Phase' : 'Mark Phase Completed'}</span>
          </button>

          {/* Quick Tools Row */}
          <div className="flex items-center gap-2">
            <button
              onClick={onOpenBioHack}
              className="flex-1 py-2 px-3 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-300 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>⚡ 2-Min Reset</span>
            </button>

            <button
              onClick={onOpenBiomechanics}
              className="flex-1 py-2 px-3 rounded-xl bg-cyan-500/20 hover:bg-cyan-500/30 border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center justify-center space-x-1.5 transition-all"
            >
              <Activity className="w-3.5 h-3.5" />
              <span>Posture Guide</span>
            </button>
          </div>

          {/* Next Phase Teaser */}
          {nextItem && (
            <div className="text-[11px] text-slate-400 flex items-center space-x-1.5 px-2">
              <span>Next up:</span>
              <span className="font-semibold text-slate-200">{nextItem.title}</span>
              <span className="text-emerald-400">({nextItem.timeSlot})</span>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}

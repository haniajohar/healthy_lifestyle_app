import React, { useState } from 'react';
import { 
  Clock, 
  Sunrise, 
  Sun, 
  Sunset, 
  Moon, 
  Sparkles, 
  Utensils, 
  Footprints, 
  Heart, 
  Info,
  ChevronDown,
  ChevronUp
} from 'lucide-react';

const ICON_MAP = {
  Sunrise,
  Sun,
  Sunset,
  Moon,
  Sparkles,
  Utensils,
  Footprints,
  Heart
};

export default function RoutineTimeline({ routine = [], prayerTimes, weather }) {
  const [expandedId, setExpandedId] = useState(null);

  const toggleExpand = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2 text-xs uppercase tracking-wider text-emerald-400 font-semibold">
            <Clock className="w-3.5 h-3.5" />
            <span>Circadian Solar Alignment</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Adaptive 24-Hour Sunnah Routine
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Dynamically synchronized with today's solar trajectory and prayer coordinates.
          </p>
        </div>

        <div className="flex items-center space-x-2 text-xs text-slate-400 bg-slate-900/80 px-3.5 py-1.5 rounded-full border border-white/10 self-start sm:self-auto">
          <span>Qaylulah window:</span>
          <strong className="text-emerald-300">{prayerTimes?.qaylulahWindow}</strong>
        </div>
      </div>

      {/* Timeline Stream */}
      <div className="relative border-l-2 border-emerald-500/30 ml-4 sm:ml-6 pl-6 sm:pl-8 space-y-6 py-2">
        {routine.map((item, idx) => {
          const IconComp = ICON_MAP[item.icon] || Sparkles;
          const isExpanded = expandedId === item.id;

          return (
            <div key={item.id} className="relative group">
              
              {/* Timeline Pin Node */}
              <div className="absolute -left-[35px] sm:-left-[43px] top-1.5 w-8 h-8 rounded-full bg-slate-950 border-2 border-emerald-400 shadow-glow-emerald flex items-center justify-center text-emerald-300 transition-transform group-hover:scale-110">
                <IconComp className="w-4 h-4" />
              </div>

              {/* Timeline Card */}
              <div className="glass-panel glass-panel-hover rounded-2xl p-5 transition-all">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center space-x-2.5">
                    <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2.5 py-0.5 rounded-lg border border-emerald-500/30">
                      {item.time}
                    </span>
                    <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                      {item.period}
                    </span>
                  </div>

                  <span className="text-[10px] uppercase font-bold tracking-wider px-2.5 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10">
                    {item.category}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mt-2">
                  {item.title}
                </h3>

                <p className="text-xs sm:text-sm text-slate-300 mt-1 leading-relaxed">
                  {item.description}
                </p>

                {/* Expandable Scientific Rationale */}
                <div className="mt-3 pt-3 border-t border-white/5">
                  <button
                    onClick={() => toggleExpand(item.id)}
                    className="flex items-center space-x-1.5 text-xs text-cyan-400 hover:text-cyan-300 font-medium transition-colors"
                  >
                    <Info className="w-3.5 h-3.5" />
                    <span>Scientific Justification</span>
                    {isExpanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>

                  {isExpanded && (
                    <div className="mt-2.5 p-3 rounded-xl bg-cyan-950/30 border border-cyan-500/25 text-xs text-cyan-200 leading-relaxed animate-fadeIn">
                      {item.scientificAdvantage}
                    </div>
                  )}
                </div>

              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { 
  Clock, 
  Sunrise, 
  Sun, 
  Sunset, 
  Moon, 
  Utensils, 
  Coffee, 
  Activity, 
  Sparkles, 
  CheckCircle2, 
  Circle, 
  User, 
  MapPin, 
  Droplets, 
  Check, 
  BookOpen, 
  Microscope,
  RotateCcw
} from 'lucide-react';

const ICON_MAP = {
  Sunrise,
  Sun,
  Sunset,
  Moon,
  Utensils,
  Coffee,
  Activity,
  Sparkles
};

export default function ScheduleView({ 
  schedule = [], 
  bioProfile, 
  weather, 
  onOpenProfile, 
  onToggleScheduleItem, 
  completedIds = [] 
}) {
  const [filter, setFilter] = useState('all');

  const filteredSchedule = schedule.filter(item => {
    if (filter === 'morning') return item.periodTag.includes('Morning');
    if (filter === 'afternoon') return item.periodTag.includes('Afternoon');
    if (filter === 'evening') return item.periodTag.includes('Evening') || item.periodTag.includes('Night');
    return true;
  });

  const completedCount = schedule.filter(item => completedIds.includes(item.id)).length;
  const totalCount = schedule.length || 1;
  const progressPercent = Math.round((completedCount / totalCount) * 100);

  return (
    <div className="space-y-6">
      
      {/* Bio-Profile & Input Parameters Hero Card */}
      <div className="glass-panel glass-panel-emerald rounded-3xl p-6 relative overflow-hidden">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          <div>
            <div className="flex items-center space-x-2 text-xs uppercase tracking-wider text-emerald-300 font-semibold">
              <Clock className="w-4 h-4 text-emerald-400" />
              <span>Personalized Circadian Protocol</span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mt-1.5 tracking-tight">
              Complete Morning-to-Night Schedule
            </h2>
            
            <p className="text-xs sm:text-sm text-emerald-100/90 mt-1 max-w-2xl leading-relaxed">
              Tailored specifically to your biological profile and real-time environmental conditions, governed by authentic Islamic lifestyle rules and scientific physiology.
            </p>

            {/* Input Pills Row */}
            <div className="flex flex-wrap items-center gap-2.5 mt-4">
              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/15 text-xs text-white">
                <User className="w-3.5 h-3.5 text-amber-400" />
                <span>Age: <strong>{bioProfile?.age}</strong></span>
                <span className="text-[10px] text-slate-400 uppercase">({bioProfile?.gender})</span>
              </div>

              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/15 text-xs text-white">
                <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                <span>Area: <strong>{weather?.temperature}°C</strong> ({weather?.conditionText})</span>
              </div>

              <div className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/80 border border-white/15 text-xs text-white">
                <Droplets className="w-3.5 h-3.5 text-blue-400" />
                <span>Hydration Target: <strong className="text-blue-300">{bioProfile?.hydrationTarget}</strong></span>
              </div>

              <button
                onClick={onOpenProfile}
                className="text-xs px-3 py-1.5 rounded-full bg-emerald-600/40 hover:bg-emerald-600 text-emerald-200 hover:text-white border border-emerald-500/40 font-medium transition-all"
              >
                Change Details ✎
              </button>
            </div>
          </div>

          {/* Progress Circular Badge */}
          <div className="flex items-center space-x-4 shrink-0 bg-slate-950/60 p-4 rounded-2xl border border-white/10">
            <div className="relative w-16 h-16 rounded-full flex items-center justify-center bg-slate-900 border-2 border-emerald-400/50">
              <span className="text-base font-extrabold text-emerald-300">{progressPercent}%</span>
            </div>
            <div>
              <p className="text-xs text-slate-300 font-semibold">Daily Progress</p>
              <p className="text-[11px] text-slate-400">{completedCount} of {totalCount} completed</p>
            </div>
          </div>

        </div>

        {/* Progress Bar */}
        <div className="mt-6 pt-4 border-t border-emerald-500/20 flex items-center justify-between gap-4">
          <div className="flex-1 h-2 bg-slate-900 rounded-full overflow-hidden p-[1px] border border-white/10">
            <div 
              className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <span className="text-[11px] text-emerald-300 font-mono font-medium">
            {completedCount}/{totalCount} Done
          </span>
        </div>

      </div>

      {/* Filter Tabs */}
      <div className="flex overflow-x-auto no-scrollbar space-x-2 pb-1">
        <FilterButton active={filter === 'all'} onClick={() => setFilter('all')} label="All Day (Full Schedule)" />
        <FilterButton active={filter === 'morning'} onClick={() => setFilter('morning')} label="Morning (Dawn - 12 PM)" />
        <FilterButton active={filter === 'afternoon'} onClick={() => setFilter('afternoon')} label="Afternoon (12 PM - Sunset)" />
        <FilterButton active={filter === 'evening'} onClick={() => setFilter('evening')} label="Evening & Night" />
      </div>

      {/* Schedule Items List */}
      <div className="space-y-4">
        {filteredSchedule.map((item, index) => {
          const IconComp = ICON_MAP[item.icon] || Sparkles;
          const isDone = completedIds.includes(item.id);

          return (
            <div 
              key={item.id}
              className={`glass-panel rounded-3xl p-5 sm:p-6 border transition-all duration-200 ${
                isDone 
                  ? 'bg-emerald-950/30 border-emerald-500/40 opacity-90' 
                  : 'glass-panel-hover border-white/10'
              }`}
            >
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                
                {/* Header: Checkbox + Icon + Time & Title */}
                <div className="flex items-start space-x-3.5 flex-1">
                  
                  {/* Interactive Checkbox */}
                  <button
                    onClick={() => onToggleScheduleItem(item.id)}
                    className="mt-1 text-slate-400 hover:text-emerald-400 transition-colors shrink-0"
                    title="Mark completed"
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-6 h-6 text-emerald-400 fill-emerald-950/40" />
                    ) : (
                      <Circle className="w-6 h-6 text-slate-500 hover:text-emerald-400" />
                    )}
                  </button>

                  <div className="p-2.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0 hidden sm:block">
                    <IconComp className="w-5 h-5" />
                  </div>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-xs font-mono font-bold text-emerald-300 bg-emerald-950/80 px-2.5 py-0.5 rounded-md border border-emerald-500/30">
                        {item.timeSlot}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wide">
                        {item.periodTag}
                      </span>
                    </div>

                    <h3 className={`text-base sm:text-lg font-bold mt-1.5 transition-all ${
                      isDone ? 'text-emerald-300 line-through opacity-80' : 'text-white'
                    }`}>
                      {item.title}
                    </h3>
                  </div>

                </div>

              </div>

              {/* DUAL PILLARS ROW: Islamic Rule + Scientific Advantage */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5 mt-4">
                
                {/* Islamic Rule */}
                <div className="p-3.5 rounded-2xl bg-emerald-950/40 border border-emerald-500/25">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Islamic Rule / Principle</span>
                  </div>
                  <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">
                    {item.islamicRule}
                  </p>
                </div>

                {/* Scientific Advantage */}
                <div className="p-3.5 rounded-2xl bg-cyan-950/40 border border-cyan-500/25">
                  <div className="flex items-center space-x-1.5 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                    <Microscope className="w-3.5 h-3.5" />
                    <span>Scientific Justified Advantage</span>
                  </div>
                  <p className="text-xs text-slate-200 mt-1.5 leading-relaxed">
                    {item.scientificAdvantage}
                  </p>
                </div>

              </div>

              {/* Actionable User Guidance */}
              <div className="mt-3.5 p-3 rounded-2xl bg-slate-900/90 border border-white/10 flex items-start space-x-2.5 text-xs">
                <span className="font-bold text-amber-300 shrink-0 uppercase tracking-wider text-[10px] mt-0.5 bg-amber-500/20 px-2 py-0.5 rounded-md">
                  Action Step:
                </span>
                <span className="text-slate-200 leading-relaxed">
                  {item.userGuidance}
                </span>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

function FilterButton({ active, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className={`px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition-all ${
        active
          ? 'bg-emerald-600 text-white shadow-glow-emerald'
          : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/10'
      }`}
    >
      {label}
    </button>
  );
}

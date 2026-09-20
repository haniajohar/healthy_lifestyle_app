import React from 'react';
import { 
  MapPin, 
  User, 
  Sparkles, 
  Clock, 
  Activity, 
  BookOpen, 
  Apple, 
  CheckCircle2, 
  CalendarDays
} from 'lucide-react';

export default function Navbar({ 
  profile, 
  weather, 
  prayerData, 
  activeTab, 
  setActiveTab, 
  onOpenProfile, 
  onOpenAiConsultant 
}) {
  const nextPrayer = prayerData?.nextPrayer;
  const minutesLeft = prayerData?.timeUntilMinutes;

  return (
    <header className="sticky top-0 z-40 w-full glass-panel border-b border-white/10 bg-slate-950/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Logo & Brand */}
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => setActiveTab('schedule')}>
            <div className="w-11 h-11 rounded-xl bg-gradient-to-tr from-emerald-600 to-emerald-400 p-[2px] shadow-glow-emerald flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-emerald-400 font-serif font-bold text-xl">
                ⚖️
              </div>
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <span className="font-serif font-bold text-xl text-white tracking-wide">
                  AL-MIZAN
                </span>
                <span className="font-arabic text-emerald-400 text-lg font-bold">
                  الميزان
                </span>
              </div>
              <p className="text-[11px] text-slate-400 tracking-wider uppercase font-medium">
                Climate × Islamic Rules × Scientific Advantages
              </p>
            </div>
          </div>

          {/* User Parameters Quick Status */}
          <div className="hidden md:flex items-center space-x-2.5">
            {/* Location Pill */}
            <button 
              onClick={onOpenProfile}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-white/10 hover:border-emerald-500/50 hover:bg-slate-800 transition-all text-xs font-medium text-slate-200"
            >
              <MapPin className="w-3.5 h-3.5 text-emerald-400" />
              <span>{profile.city || 'Detecting...'}</span>
              <span className="text-emerald-400 font-bold">{weather?.temperature ? `${weather.temperature}°C` : ''}</span>
            </button>

            {/* Age & Gender Pill */}
            <button 
              onClick={onOpenProfile}
              className="flex items-center space-x-1.5 px-3 py-1.5 rounded-full bg-slate-900/90 border border-white/10 hover:border-emerald-500/50 hover:bg-slate-800 transition-all text-xs font-medium text-slate-200"
            >
              <User className="w-3.5 h-3.5 text-amber-400" />
              <span>Age <strong>{profile.age}</strong></span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-semibold capitalize">
                {profile.gender || 'male'}
              </span>
            </button>

            {/* Next Prayer Pill */}
            {nextPrayer && (
              <div className="flex items-center space-x-2 px-3 py-1.5 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-xs font-medium text-emerald-300">
                <Clock className="w-3.5 h-3.5 text-emerald-400 animate-pulse-subtle" />
                <span>Next: <strong>{nextPrayer.name}</strong> ({nextPrayer.time})</span>
              </div>
            )}
          </div>

          {/* AI Bio-Scholar Button */}
          <div className="flex items-center space-x-2">
            <button
              onClick={onOpenAiConsultant}
              className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-500 hover:from-emerald-500 hover:to-teal-500 text-white text-xs sm:text-sm font-semibold shadow-glow-emerald transition-all transform hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Ask Bio-Scholar</span>
            </button>
          </div>

        </div>

        {/* Tab Navigation */}
        <div className="flex overflow-x-auto no-scrollbar space-x-1 sm:space-x-2 py-2 border-t border-white/5">
          <TabButton 
            active={activeTab === 'schedule'} 
            onClick={() => setActiveTab('schedule')} 
            icon={<CalendarDays className="w-4 h-4" />}
            label="Complete Daily Schedule"
          />
          <TabButton 
            active={activeTab === 'climate'} 
            onClick={() => setActiveTab('climate')} 
            icon={<Activity className="w-4 h-4" />}
            label="Environmental Health Diagnostics"
          />
          <TabButton 
            active={activeTab === 'codex'} 
            onClick={() => setActiveTab('codex')} 
            icon={<BookOpen className="w-4 h-4" />}
            label="Islamic Rules & Science Library"
          />
          <TabButton 
            active={activeTab === 'superfoods'} 
            onClick={() => setActiveTab('superfoods')} 
            icon={<Apple className="w-4 h-4" />}
            label="Wholesome Superfoods"
          />
          <TabButton 
            active={activeTab === 'habits'} 
            onClick={() => setActiveTab('habits')} 
            icon={<CheckCircle2 className="w-4 h-4" />}
            label="Habit Discipline Tracker"
          />
        </div>

      </div>
    </header>
  );
}

function TabButton({ active, onClick, icon, label }) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center space-x-2 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-medium whitespace-nowrap transition-all ${
        active 
          ? 'bg-emerald-600/30 text-emerald-300 border border-emerald-500/40 shadow-inner' 
          : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900/60'
      }`}
    >
      {icon}
      <span>{label}</span>
    </button>
  );
}

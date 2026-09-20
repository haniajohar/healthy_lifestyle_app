import React from 'react';
import { 
  Sun, 
  CloudSun, 
  Droplets, 
  Wind, 
  ShieldAlert, 
  AlertTriangle, 
  Sparkles, 
  Compass, 
  Flame, 
  Snowflake,
  UserCheck
} from 'lucide-react';

export default function ClimateHeader({ weather, prayerData, profile, recommendationData, onOpenProfile }) {
  if (!weather || !recommendationData) return null;

  const { climateAlerts, ageProfile } = recommendationData;
  const prayers = prayerData?.prayers || [];
  const nextPrayer = prayerData?.nextPrayer;

  return (
    <div className="space-y-6">
      
      {/* Dynamic Climate Alerts Banner */}
      {climateAlerts && climateAlerts.length > 0 && (
        <div className="space-y-3">
          {climateAlerts.map((alert, idx) => (
            <div 
              key={idx}
              className={`p-4 rounded-2xl flex items-start space-x-3.5 border ${
                alert.type === 'critical'
                  ? 'bg-rose-950/40 border-rose-500/40 text-rose-200'
                  : 'bg-amber-950/40 border-amber-500/40 text-amber-200'
              }`}
            >
              <div className="p-2 rounded-xl bg-white/5 shrink-0 mt-0.5">
                {alert.type === 'critical' ? (
                  <Flame className="w-5 h-5 text-rose-400 animate-bounce" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-amber-400" />
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center space-x-2">
                  <h4 className="font-semibold text-sm">{alert.title}</h4>
                  <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-white/10">
                    Sunnah Medical Alert
                  </span>
                </div>
                <p className="text-xs mt-1 text-slate-300 leading-relaxed">
                  {alert.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Main Environmental & Bio-Profile Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
        
        {/* Card 1: Live Environmental Status */}
        <div className="glass-panel rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
          
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold text-emerald-400 flex items-center space-x-1.5">
                <Sun className="w-3.5 h-3.5" />
                <span>Live Environmental Diagnostics</span>
              </span>
              <button 
                onClick={onOpenProfile} 
                className="text-[11px] text-slate-400 hover:text-emerald-300 underline underline-offset-2"
              >
                Change Area
              </button>
            </div>

            <div className="mt-4 flex items-baseline space-x-3">
              <span className="text-5xl font-extrabold text-white tracking-tight">
                {weather.temperature}°C
              </span>
              <div className="text-xs text-slate-400">
                <p>Feels like <strong className="text-slate-200">{weather.feelsLike}°C</strong></p>
                <p className="text-emerald-300 font-medium">{weather.conditionText}</p>
              </div>
            </div>
          </div>

          {/* Micro-metrics Row */}
          <div className="grid grid-cols-3 gap-2 mt-6 pt-4 border-t border-white/10 text-center">
            <div className="p-2 rounded-xl bg-slate-900/60 border border-white/5">
              <div className="flex items-center justify-center space-x-1 text-slate-400 text-[11px]">
                <Droplets className="w-3 h-3 text-cyan-400" />
                <span>Humidity</span>
              </div>
              <p className="text-sm font-bold text-white mt-1">{weather.humidity}%</p>
            </div>

            <div className="p-2 rounded-xl bg-slate-900/60 border border-white/5">
              <div className="flex items-center justify-center space-x-1 text-slate-400 text-[11px]">
                <Sun className="w-3 h-3 text-amber-400" />
                <span>UV Index</span>
              </div>
              <p className={`text-sm font-bold mt-1 ${weather.uvIndex >= 7 ? 'text-amber-400' : 'text-emerald-400'}`}>
                {weather.uvIndex} <span className="text-[10px] font-normal">{weather.uvIndex >= 7 ? '(High)' : '(Mod)'}</span>
              </p>
            </div>

            <div className="p-2 rounded-xl bg-slate-900/60 border border-white/5">
              <div className="flex items-center justify-center space-x-1 text-slate-400 text-[11px]">
                <Wind className="w-3 h-3 text-teal-400" />
                <span>Air Quality</span>
              </div>
              <p className="text-sm font-bold text-emerald-300 mt-1">
                {weather.aqi} <span className="text-[10px] font-normal">AQI</span>
              </p>
            </div>
          </div>
        </div>

        {/* Card 2: Age-Specific Biological Baseline */}
        <div className="glass-panel glass-panel-gold rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold text-amber-400 flex items-center space-x-1.5">
                <UserCheck className="w-3.5 h-3.5" />
                <span>Age-Specific Biology</span>
              </span>
              <button 
                onClick={onOpenProfile} 
                className="text-[11px] text-amber-300/80 hover:text-amber-200 underline underline-offset-2"
              >
                Edit Age ({profile.age}y)
              </button>
            </div>

            <h3 className="text-base font-bold text-white mt-3">
              {ageProfile?.label}
            </h3>
            
            <p className="text-xs text-amber-200/90 mt-1 font-medium">
              Target: {ageProfile?.focus}
            </p>

            <p className="text-xs text-slate-300 mt-3 leading-relaxed">
              {ageProfile?.scientificPrescription}
            </p>
          </div>

          <div className="mt-4 pt-3 border-t border-amber-500/20">
            <div className="text-[11px] text-amber-300 font-semibold uppercase tracking-wider">
              Prophetic Strategy
            </div>
            <p className="text-xs text-slate-200 mt-1">
              {ageProfile?.sunnahStrategy}
            </p>
          </div>
        </div>

        {/* Card 3: Solar & Prayer Progress Rhythm */}
        <div className="glass-panel glass-panel-emerald rounded-3xl p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase tracking-wider font-semibold text-emerald-400 flex items-center space-x-1.5">
                <Compass className="w-3.5 h-3.5" />
                <span>Solar & Circadian Dial</span>
              </span>
              <span className="text-xs text-slate-400">
                Sunrise: {prayerData?.sunrise}
              </span>
            </div>

            <div className="mt-4">
              <div className="flex justify-between items-baseline">
                <span className="text-xs text-slate-400">Next Prayer Anchor</span>
                <span className="text-xs font-semibold text-emerald-300">
                  {nextPrayer?.nameAr}
                </span>
              </div>
              <div className="text-2xl font-bold text-white mt-1">
                {nextPrayer?.name} <span className="text-emerald-400 text-lg">({nextPrayer?.time})</span>
              </div>
            </div>

            {/* Prayer timeline mini bar */}
            <div className="mt-5 space-y-2">
              <div className="flex justify-between text-[11px] font-medium text-slate-400">
                {prayers.map((pr) => (
                  <span 
                    key={pr.id} 
                    className={`transition-all ${nextPrayer?.id === pr.id ? 'text-emerald-300 font-bold scale-105' : ''}`}
                  >
                    {pr.name}
                  </span>
                ))}
              </div>
              <div className="h-2 w-full bg-slate-900 rounded-full overflow-hidden p-[2px] border border-white/10">
                <div 
                  className="h-full bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 rounded-full transition-all duration-1000"
                  style={{ width: `${Math.min(100, Math.max(10, prayerData?.solarProgress || 45))}%` }}
                />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-emerald-500/20 flex justify-between items-center text-xs">
            <span className="text-slate-400">Qaylulah (Nap) Window:</span>
            <span className="font-semibold text-emerald-300">{prayerData?.qaylulahWindow}</span>
          </div>
        </div>

      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { 
  BookOpen, 
  Microscope, 
  CheckCircle, 
  Sparkles, 
  Droplets,
  Sun,
  Utensils,
  Moon,
  Wind,
  Activity,
  Heart,
  ShieldCheck,
  Footprints,
  ThermometerSnowflake,
  Apple,
  Clock
} from 'lucide-react';

const ICON_MAP = {
  Droplets,
  Sun,
  Utensils,
  Moon,
  Wind,
  Activity,
  Heart,
  ShieldCheck,
  Footprints,
  ThermometerSnowflake,
  Apple,
  Clock,
  Sparkles
};

export default function GuidanceCard({ item, expandedByDefault = false }) {
  const [isExpanded, setIsExpanded] = useState(expandedByDefault);
  const IconComponent = ICON_MAP[item.icon] || Sparkles;

  return (
    <div className="glass-panel glass-panel-hover rounded-3xl p-6 relative overflow-hidden transition-all duration-300">
      
      {/* Card Header: Category & Title */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400 shrink-0">
            <IconComponent className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[11px] font-semibold uppercase tracking-wider text-emerald-400">
              {item.category}
            </span>
            <h3 className="text-base sm:text-lg font-bold text-white mt-0.5">
              {item.title}
            </h3>
            <p className="text-xs text-slate-400">
              {item.subtitle}
            </p>
          </div>
        </div>

        {/* Age Badges */}
        <div className="hidden sm:flex flex-wrap gap-1.5 justify-end">
          {item.ageSuitability.map((age, i) => (
            <span key={i} className="text-[10px] px-2 py-0.5 rounded-md bg-white/5 text-slate-300 border border-white/10 font-medium">
              {age}
            </span>
          ))}
        </div>
      </div>

      {/* DUAL-PILLAR GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
        
        {/* PILLAR 1: ISLAMIC RULE / PRINCIPLE */}
        <div className="rounded-2xl p-4 bg-emerald-950/30 border border-emerald-500/25 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-400">
                <BookOpen className="w-3.5 h-3.5" />
                <span>Islamic Lifestyle Rule</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 font-bold">
                Established Tradition
              </span>
            </div>

            <p className="text-xs text-slate-200 mt-3 leading-relaxed">
              {item.hadith}
            </p>
          </div>

          <div className="mt-4 pt-2.5 border-t border-emerald-500/20 flex items-center justify-between text-[11px] text-emerald-400/90 font-medium">
            <span>Tradition Reference:</span>
            <span className="font-semibold text-emerald-300">{item.source}</span>
          </div>
        </div>

        {/* PILLAR 2: SCIENTIFIC & MEDICAL JUSTIFICATION */}
        <div className="rounded-2xl p-4 bg-cyan-950/30 border border-cyan-500/25 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between">
              <span className="flex items-center space-x-1.5 text-xs font-semibold uppercase tracking-wider text-cyan-400">
                <Microscope className="w-3.5 h-3.5" />
                <span>Medical Science Justification</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 font-bold">
                Physiological Mechanism
              </span>
            </div>

            <p className="text-xs text-slate-200 mt-3 leading-relaxed">
              {item.scientificMechanism}
            </p>

            {item.clinicalBenefits && (
              <ul className="mt-3 space-y-1.5">
                {item.clinicalBenefits.slice(0, isExpanded ? 5 : 2).map((ben, idx) => (
                  <li key={idx} className="text-[11px] text-cyan-200/90 flex items-start space-x-1.5">
                    <CheckCircle className="w-3 h-3 text-cyan-400 shrink-0 mt-0.5" />
                    <span>{ben}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <button 
            onClick={() => setIsExpanded(!isExpanded)}
            className="mt-3 text-[11px] text-cyan-400 hover:text-cyan-300 font-medium self-end transition-colors"
          >
            {isExpanded ? 'Show less' : 'Read clinical benefits →'}
          </button>
        </div>

      </div>

      {/* Practical Action Protocol Banner */}
      <div className="mt-4 p-3.5 rounded-2xl bg-slate-900/90 border border-white/10 flex items-center space-x-3">
        <div className="p-1.5 rounded-lg bg-amber-500/20 text-amber-400 shrink-0">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="text-xs">
          <span className="font-semibold text-amber-300">Action Step: </span>
          <span className="text-slate-200">{item.actionProtocol}</span>
        </div>
      </div>

    </div>
  );
}

import React, { useState } from 'react';
import { SUPERFOODS_DATABASE } from '../data/superfoodsDatabase';
import { 
  Apple, 
  Sparkles, 
  Droplet, 
  Citrus, 
  ShieldCheck, 
  Coffee, 
  Sun, 
  BookOpen, 
  Microscope,
  Calendar
} from 'lucide-react';

const ICON_MAP = {
  Citrus,
  Droplet,
  Sparkles,
  ShieldCheck,
  Coffee,
  Sun,
  Apple
};

export default function SuperfoodsGuide({ weather }) {
  const [filter, setFilter] = useState('all');

  const filteredFoods = SUPERFOODS_DATABASE.filter(food => {
    if (filter === 'heat') return food.id === 'food-01' || food.id === 'food-06';
    if (filter === 'cold') return food.id === 'food-02' || food.id === 'food-04' || food.id === 'food-05';
    if (filter === 'gut') return food.id === 'food-02' || food.id === 'food-03' || food.id === 'food-05';
    return true;
  });

  return (
    <div className="space-y-6">
      
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs uppercase tracking-wider text-emerald-400 font-semibold">
            <Apple className="w-3.5 h-3.5" />
            <span>Prophetic Pharmacopeia</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
            Sunnah Superfoods & Biochemical Synergy
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
            Ancient sacred nutrition analyzed through modern nutritional biochemistry and climate adaptation.
          </p>
        </div>

        {/* Filter Chips */}
        <div className="flex overflow-x-auto no-scrollbar space-x-2">
          <FilterChip active={filter === 'all'} onClick={() => setFilter('all')} label="All Superfoods" />
          <FilterChip active={filter === 'heat'} onClick={() => setFilter('heat')} label="Heat & Electrolytes" />
          <FilterChip active={filter === 'cold'} onClick={() => setFilter('cold')} label="Immunity & Cold" />
          <FilterChip active={filter === 'gut'} onClick={() => setFilter('gut')} label="Gut & Serotonin" />
        </div>
      </div>

      {/* Grid of Superfood Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredFoods.map((food) => {
          const IconComp = ICON_MAP[food.icon] || Apple;

          return (
            <div 
              key={food.id}
              className="glass-panel glass-panel-hover rounded-3xl p-5 flex flex-col justify-between transition-all"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="p-2.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 text-emerald-400">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <span className="font-arabic text-lg font-bold text-emerald-300" dir="rtl">
                    {food.arabicName}
                  </span>
                </div>

                <h3 className="text-base font-bold text-white mt-3">
                  {food.name}
                </h3>

                {/* Hadith Citation */}
                <div className="mt-2 p-2.5 rounded-xl bg-emerald-950/40 border border-emerald-500/20 text-xs">
                  <p className="text-emerald-200/90 italic">
                    {food.hadithQuote}
                  </p>
                  <span className="block mt-1 text-[10px] text-emerald-400 font-semibold">
                    — {food.hadithSource}
                  </span>
                </div>

                {/* Biochemical Profile */}
                <div className="mt-3.5 space-y-2">
                  <div className="text-[11px] text-cyan-300 font-semibold flex items-center space-x-1">
                    <Microscope className="w-3 h-3" />
                    <span>Biochemical Matrix</span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {food.biochemicalProfile}
                  </p>
                </div>

                {/* Climate & Age Impact */}
                <div className="mt-3 pt-3 border-t border-white/5 space-y-1.5 text-[11px]">
                  <p className="text-amber-200">
                    <strong className="text-amber-300">Climate Synergy:</strong> {food.climateSynergy}
                  </p>
                  <p className="text-slate-300">
                    <strong className="text-slate-200">Age Target:</strong> {food.ageBenefit}
                  </p>
                </div>
              </div>

              {/* Protocol Footer */}
              <div className="mt-4 pt-3 border-t border-white/10 text-xs">
                <span className="font-semibold text-emerald-400">Usage: </span>
                <span className="text-slate-200">{food.intakeProtocol}</span>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}

function FilterChip({ active, onClick, label }) {
  return (
    <button
      onClick={onClick}
      className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
        active 
          ? 'bg-emerald-600 text-white shadow-glow-emerald' 
          : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/10'
      }`}
    >
      {label}
    </button>
  );
}

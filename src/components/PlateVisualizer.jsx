import React, { useState } from 'react';
import { 
  Utensils, 
  Droplets, 
  Wind, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle2, 
  Activity,
  ArrowRight
} from 'lucide-react';

export default function PlateVisualizer({ weather, profile }) {
  const [activeSegment, setActiveSegment] = useState('food'); // 'food' | 'water' | 'air'
  const [compareMode, setCompareMode] = useState('sunnah'); // 'sunnah' | 'overfilled'

  const isHot = weather.temperature >= 30;

  const segmentData = {
    food: {
      title: '1/3 Wholesome Solid Food',
      color: 'emerald',
      badge: 'Nutritional Substrate',
      description: 'Fill no more than one third of your anatomical gastric capacity with solid nourishment.',
      foodsRecommended: isHot
        ? 'Lean proteins, fresh cucumber, ripe dates, leafy herbs, olive oil drizzled on sourdough, watermelon.'
        : 'Whole oats/barley porridge (Talbina), warm broth, lentils, dates, raw honey, olive oil.',
      physiology: 'Leaving 2/3 of stomach free from solid compaction allows the muscular antrum to grind food smoothly into liquid chyme. Prevents excessive gastric acid production.',
      tip: 'Chew deliberately for at least 15-20 minutes. Leptin satiety hormones take 20 minutes to reach the brain arcuate nucleus.'
    },
    water: {
      title: '1/3 Liquid Hydration',
      color: 'cyan',
      badge: 'Fluid Matrix',
      description: 'Allocate one third of your stomach volume for pure fluids.',
      foodsRecommended: isHot 
        ? 'Room-temperature or lightly cool water, coconut water, water with mint or lime.' 
        : 'Warm water with pure raw honey, green tea, or warm herbal infusions.',
      physiology: 'Consuming water 15 minutes before meals or in small sips rather than gulping huge amounts during food ingestion maintains proper concentration of digestive pepsin and hydrochloric acid.',
      tip: 'Always drink seated in 3 calm breaths. Never gulp ice water immediately after hot outdoor exposure.'
    },
    air: {
      title: '1/3 Empty Space for Respiration',
      color: 'amber',
      badge: 'Circadian Airflow',
      description: 'Intentionally leave one third of your stomach empty for effortless breath and motility.',
      foodsRecommended: 'Empty space — zero food and zero liquid.',
      physiology: 'When the stomach is filled past 65-70% capacity, intragastric pressure spikes exponentially. This forces open the lower esophageal sphincter (LES), creating acid reflux (GERD) and postprandial somnolence (food coma) as massive blood pools in splanchnic circulation.',
      tip: 'Stop eating at the first subtle sensation of comfort, well before feeling heavy or stuffed.'
    }
  };

  const curr = segmentData[activeSegment];

  return (
    <div className="glass-panel glass-panel-hover rounded-3xl p-6 relative overflow-hidden border border-emerald-500/25">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs uppercase tracking-wider text-emerald-400 font-semibold">
            <Utensils className="w-4 h-4 text-emerald-400" />
            <span>Interactive Gastric Proportionality</span>
          </div>
          <h3 className="text-xl font-bold text-white mt-1">
            The Prophetic 1/3 Plate Model
          </h3>
          <p className="text-xs text-slate-300 mt-0.5">
            Explore the physiological science of 1/3 Food, 1/3 Liquid, and 1/3 Air.
          </p>
        </div>

        {/* Compare Toggle */}
        <div className="flex items-center space-x-1.5 p-1 rounded-2xl bg-slate-900 border border-white/10 self-start sm:self-auto">
          <button
            onClick={() => setCompareMode('sunnah')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              compareMode === 'sunnah'
                ? 'bg-emerald-600 text-white shadow-glow-emerald'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Prophetic Balance (1/3)
          </button>
          <button
            onClick={() => setCompareMode('overfilled')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              compareMode === 'overfilled'
                ? 'bg-rose-600 text-white shadow-sm'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Overfilled (Modern Diet)
          </button>
        </div>
      </div>

      {/* Plate Visualizer Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6 items-center">
        
        {/* Visual Plate Graphic (5 columns) */}
        <div className="lg:col-span-5 flex flex-col items-center justify-center">
          
          {compareMode === 'sunnah' ? (
            <div className="relative w-56 h-56 rounded-full border-4 border-emerald-500/30 bg-slate-900/90 shadow-glow-emerald p-2 flex items-center justify-center">
              
              {/* Three Interactive Wedges */}
              <div className="w-full h-full rounded-full relative overflow-hidden flex flex-col">
                
                {/* 1/3 Food Top */}
                <button
                  onClick={() => setActiveSegment('food')}
                  className={`h-1/3 w-full transition-all flex items-center justify-center space-x-1.5 border-b border-white/10 ${
                    activeSegment === 'food' ? 'bg-emerald-600/50 text-white font-bold' : 'bg-emerald-950/40 text-emerald-300 hover:bg-emerald-900/30'
                  }`}
                >
                  <Utensils className="w-4 h-4" />
                  <span className="text-xs font-semibold">1/3 Food</span>
                </button>

                {/* 1/3 Water Middle */}
                <button
                  onClick={() => setActiveSegment('water')}
                  className={`h-1/3 w-full transition-all flex items-center justify-center space-x-1.5 border-b border-white/10 ${
                    activeSegment === 'water' ? 'bg-cyan-600/50 text-white font-bold' : 'bg-cyan-950/40 text-cyan-300 hover:bg-cyan-900/30'
                  }`}
                >
                  <Droplets className="w-4 h-4" />
                  <span className="text-xs font-semibold">1/3 Water</span>
                </button>

                {/* 1/3 Air Bottom */}
                <button
                  onClick={() => setActiveSegment('air')}
                  className={`h-1/3 w-full transition-all flex items-center justify-center space-x-1.5 ${
                    activeSegment === 'air' ? 'bg-amber-600/50 text-white font-bold' : 'bg-amber-950/40 text-amber-300 hover:bg-amber-900/30'
                  }`}
                >
                  <Wind className="w-4 h-4" />
                  <span className="text-xs font-semibold">1/3 Air</span>
                </button>

              </div>

              {/* Center Ring Indicator */}
              <div className="absolute w-12 h-12 rounded-full bg-slate-950 border border-white/20 flex items-center justify-center text-xs font-bold text-slate-200">
                1/3
              </div>

            </div>
          ) : (
            <div className="relative w-56 h-56 rounded-full border-4 border-rose-500/40 bg-rose-950/40 shadow-lg p-2 flex flex-col items-center justify-center text-center p-4">
              <AlertTriangle className="w-8 h-8 text-rose-400 mb-1" />
              <span className="text-sm font-bold text-white">Stomach Overcapacity (100%)</span>
              <p className="text-[11px] text-rose-200 mt-1">
                LES valve overwhelmed. Acid reflux, sluggishness, digestive inflammation.
              </p>
            </div>
          )}

          <span className="text-xs text-slate-400 mt-3 font-medium text-center">
            {compareMode === 'sunnah' 
              ? 'Click a section above to see medical mechanics'
              : 'Switch back to Prophetic Balance for healthy gastric motility'}
          </span>
        </div>

        {/* Detail Breakdown (7 columns) */}
        <div className="lg:col-span-7 space-y-4">
          
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-white/10 space-y-3">
            
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center space-x-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>{curr.title}</span>
              </span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/10 text-slate-200 font-semibold">
                {curr.badge}
              </span>
            </div>

            <p className="text-xs text-slate-200 leading-relaxed font-medium">
              {curr.description}
            </p>

            <div className="p-3 rounded-xl bg-slate-950/70 border border-white/5 space-y-1">
              <span className="text-[11px] text-amber-300 font-semibold block">
                Climate & Bio Recommendation:
              </span>
              <p className="text-xs text-slate-300">
                {curr.foodsRecommended}
              </p>
            </div>

            <div className="pt-2 border-t border-white/5 space-y-1">
              <span className="text-[11px] text-cyan-300 font-semibold block">
                Physiological Mechanism:
              </span>
              <p className="text-xs text-slate-300 leading-relaxed">
                {curr.physiology}
              </p>
            </div>

            <div className="pt-2 border-t border-white/5 text-[11px] text-emerald-300 font-medium">
              <strong>Action Rule: </strong>
              <span className="text-slate-200">{curr.tip}</span>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

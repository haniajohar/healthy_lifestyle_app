import React, { useState, useEffect } from 'react';
import { 
  X, 
  Zap, 
  Droplets, 
  Heart, 
  Wind, 
  Play, 
  Pause, 
  RotateCcw, 
  Sparkles, 
  CheckCircle2,
  Apple
} from 'lucide-react';

export default function BioHackModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [activeStep, setActiveStep] = useState(0);
  const [timeLeft, setTimeLeft] = useState(120);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      setIsRunning(false);
      if (window.confetti) {
        window.confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 }
        });
      }
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const resetTimer = () => {
    setIsRunning(false);
    setTimeLeft(120);
    setActiveStep(0);
  };

  const steps = [
    {
      title: 'Cool Water Wudhu Face Splash & Nasal Rinse',
      duration: '30s',
      icon: Droplets,
      rule: 'Cool hydrotherapy over face, forearms, and deep nasal inhalation (Istinshaq).',
      science: 'Triggers the mammalian diving response via the trigeminal nerve. Instantly lowers elevated heart rate, increases cerebral blood flow, and resets parasympathetic tone.',
      action: 'Splash cool water on your face 3 times and gently rinse nostrils.'
    },
    {
      title: 'Seated Hydration (3 Sips Protocol)',
      duration: '30s',
      icon: Wind,
      rule: 'Drinking water strictly sitting down, taking 3 separate sips with breaths outside the vessel.',
      science: 'Prevents abrupt fluid gravity shock against the gastroesophageal junction. Relaxes the vagus nerve and smoothly restores cellular hydration.',
      action: 'Sit down completely, take 3 deliberate sips of water, pausing 5s between each.'
    },
    {
      title: 'Rapid Cellular Energy (Dates or Raw Honey)',
      duration: '30s',
      icon: Apple,
      rule: 'Consuming 2-3 ripe dates or half a teaspoon of pure raw honey on an empty palate.',
      science: 'Bioavailable glucose and fructose cross the blood-brain barrier within 3 minutes, recharging cortical glycogen without causing an insulin crash thanks to natural soluble fiber.',
      action: 'Eat 2 dates or 1 teaspoon of honey; let it dissolve slowly in mouth.'
    },
    {
      title: '1-Minute Nasal Diaphragmatic Calming',
      duration: '30s',
      icon: Heart,
      rule: 'Quiet reflective mindfulness (Dhikr) with deliberate slow breathing.',
      science: 'Slow 4-second inhale, 6-second exhale stimulates acetylcholine release along the vagus nerve, reducing circulating cortisol and sharpening executive focus.',
      action: 'Close eyes, breathe in through nose for 4 seconds, exhale slowly for 6 seconds.'
    }
  ];

  const formatTime = (secs) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-xl rounded-3xl border border-amber-500/30 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-950 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Zap className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
                <span>2-Minute Sunnah Bio-Hack</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                  Instant Energy
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Scientifically resets cognitive alertness, vagal tone, and adrenal fatigue.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Timer Display */}
          <div className="p-5 rounded-3xl bg-slate-900/90 border border-white/10 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="text-3xl sm:text-4xl font-extrabold font-mono text-amber-300">
                {formatTime(timeLeft)}
              </div>
              <span className="text-xs text-slate-400 font-medium">
                {timeLeft === 0 ? '✨ Reset Complete!' : isRunning ? 'Reset in progress...' : 'Ready to start'}
              </span>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition-all ${
                  isRunning 
                    ? 'bg-rose-600 hover:bg-rose-500 text-white' 
                    : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-glow-emerald'
                }`}
              >
                {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                <span>{isRunning ? 'Pause' : 'Start'}</span>
              </button>

              <button
                onClick={resetTimer}
                className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                title="Reset timer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* 4 Steps Accordion / Carousel */}
          <div className="space-y-3">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              4-Step Scientific Reset Protocol
            </span>

            {steps.map((step, idx) => {
              const IconComp = step.icon;
              const isCurrent = activeStep === idx;

              return (
                <div 
                  key={idx}
                  onClick={() => setActiveStep(idx)}
                  className={`cursor-pointer rounded-2xl p-4 border transition-all duration-200 ${
                    isCurrent 
                      ? 'bg-amber-950/40 border-amber-500/50 shadow-glow-gold' 
                      : 'bg-slate-900/60 border-white/5 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-xl border ${
                        isCurrent ? 'bg-amber-500/20 border-amber-500/40 text-amber-300' : 'bg-white/5 border-white/10 text-slate-400'
                      }`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div>
                        <div className="flex items-center space-x-2">
                          <span className="text-xs font-bold text-white">
                            Step {idx + 1}: {step.title}
                          </span>
                          <span className="text-[10px] px-1.5 py-0.5 rounded bg-white/10 text-slate-300">
                            {step.duration}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {isCurrent && (
                    <div className="mt-3 pt-3 border-t border-white/10 space-y-2 text-xs animate-fadeIn">
                      <div className="p-2.5 rounded-xl bg-slate-950/70 border border-white/5">
                        <strong className="text-amber-300 block mb-0.5">How to do it:</strong>
                        <span className="text-slate-200">{step.action}</span>
                      </div>
                      <div className="text-[11px] text-slate-400 leading-relaxed">
                        <strong className="text-cyan-300">Why it works: </strong>
                        {step.science}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </div>
  );
}

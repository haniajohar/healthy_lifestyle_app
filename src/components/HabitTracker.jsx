import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Trophy, 
  Flame, 
  RotateCcw, 
  Sparkles, 
  Award,
  BookOpen
} from 'lucide-react';

export default function HabitTracker({ initialHabits = [] }) {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('mizan_habits');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialHabits;
      }
    }
    return initialHabits;
  });

  const [streak, setStreak] = useState(() => {
    return parseInt(localStorage.getItem('mizan_streak') || '3', 10);
  });

  useEffect(() => {
    if (initialHabits.length > 0 && habits.length === 0) {
      setHabits(initialHabits);
    }
  }, [initialHabits]);

  useEffect(() => {
    localStorage.setItem('mizan_habits', JSON.stringify(habits));
  }, [habits]);

  const toggleHabit = (id) => {
    setHabits(prev => prev.map(h => {
      if (h.id === id) {
        return { ...h, completed: !h.completed };
      }
      return h;
    }));
  };

  const resetHabits = () => {
    setHabits(prev => prev.map(h => ({ ...h, completed: false })));
  };

  const completedCount = habits.filter(h => h.completed).length;
  const totalCount = habits.length || 1;
  const progressPercent = Math.round((completedCount / totalCount) * 100);
  const totalScore = habits.reduce((acc, h) => acc + (h.completed ? h.points : 0), 0);

  return (
    <div className="space-y-6">
      
      {/* Header & Stats Card */}
      <div className="glass-panel glass-panel-gold rounded-3xl p-6 relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          <div>
            <div className="flex items-center space-x-2 text-xs uppercase tracking-wider text-amber-400 font-semibold">
              <Trophy className="w-4 h-4" />
              <span>Daily Sunnah Discipline</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Discipline Score: <span className="text-amber-300">{totalScore}</span> / 100
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
              "The most beloved deeds to Allah are those that are consistent, even if they are small." (Sahih al-Bukhari 6464)
            </p>
          </div>

          <div className="flex items-center space-x-4">
            {/* Streak Counter */}
            <div className="flex items-center space-x-3 px-4 py-3 rounded-2xl bg-slate-900/80 border border-white/10">
              <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
                <Flame className="w-5 h-5 animate-pulse" />
              </div>
              <div>
                <p className="text-[11px] text-slate-400 uppercase font-semibold">Current Streak</p>
                <p className="text-lg font-bold text-white">{streak} Days</p>
              </div>
            </div>

            {/* Progress Circular Display */}
            <div className="relative w-16 h-16 rounded-full flex items-center justify-center bg-slate-900 border-2 border-amber-500/30">
              <span className="text-sm font-bold text-amber-300">{progressPercent}%</span>
            </div>
          </div>

        </div>

        {/* Progress Bar */}
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-4">
          <div className="flex-1 h-2.5 bg-slate-900 rounded-full overflow-hidden p-[2px] border border-white/10">
            <div 
              className="h-full bg-gradient-to-r from-amber-500 via-emerald-400 to-teal-400 rounded-full transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
          <button
            onClick={resetHabits}
            className="flex items-center space-x-1.5 text-xs text-slate-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset Day</span>
          </button>
        </div>

      </div>

      {/* Habit Checkboxes List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {habits.map((habit) => (
          <div
            key={habit.id}
            onClick={() => toggleHabit(habit.id)}
            className={`cursor-pointer rounded-2xl p-4.5 border transition-all duration-200 flex items-start space-x-3.5 ${
              habit.completed
                ? 'bg-emerald-950/40 border-emerald-500/50 shadow-glow-emerald'
                : 'glass-panel glass-panel-hover border-white/10'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {habit.completed ? (
                <CheckCircle2 className="w-5 h-5 text-emerald-400 animate-scale-in" />
              ) : (
                <Circle className="w-5 h-5 text-slate-500 hover:text-emerald-400 transition-colors" />
              )}
            </div>

            <div className="flex-1">
              <div className="flex items-center justify-between">
                <h4 className={`text-sm font-bold transition-all ${habit.completed ? 'text-emerald-300 line-through opacity-80' : 'text-white'}`}>
                  {habit.title}
                </h4>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300">
                  +{habit.points} pts
                </span>
              </div>
              <p className="text-xs text-slate-400 mt-1">
                {habit.subtitle}
              </p>
              <div className="flex items-center space-x-1 mt-2 text-[10px] text-emerald-400/80 font-medium">
                <BookOpen className="w-3 h-3" />
                <span>Source: {habit.hadith}</span>
              </div>
            </div>

          </div>
        ))}
      </div>

    </div>
  );
}

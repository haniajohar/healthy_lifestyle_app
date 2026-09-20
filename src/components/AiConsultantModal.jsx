import React, { useState } from 'react';
import { askBioScholar } from '../services/aiConsultant';
import { 
  X, 
  Sparkles, 
  Send, 
  BookOpen, 
  Microscope, 
  CheckCircle2, 
  Key, 
  HelpCircle,
  Loader2,
  Flame,
  Moon,
  Activity,
  Heart
} from 'lucide-react';

const SUGGESTED_QUERIES = [
  { icon: Flame, text: 'Fasting and hydration strategy during extreme summer heat' },
  { icon: Moon, text: 'Why sleeping on the right side protects heart & brain glymphatics' },
  { icon: Activity, text: 'Salah biomechanics & decompressing lower back pain from desk work' },
  { icon: Heart, text: 'Scientific advantages of the 1/3 stomach rule for acidity & digestion' },
];

export default function AiConsultantModal({ isOpen, onClose, profile, weather }) {
  if (!isOpen) return null;

  const [query, setQuery] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [apiKey, setApiKey] = useState(() => localStorage.getItem('mizan_gemini_key') || '');
  const [showKeyInput, setShowKeyInput] = useState(false);

  const handleSearch = async (queryText) => {
    const textToSearch = queryText || query;
    if (!textToSearch.trim()) return;

    setLoading(true);
    try {
      const res = await askBioScholar({
        query: textToSearch,
        profile,
        weather,
        apiKey
      });
      setResult(res);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleSaveKey = (e) => {
    e.preventDefault();
    localStorage.setItem('mizan_gemini_key', apiKey);
    setShowKeyInput(false);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-3xl rounded-3xl border border-emerald-500/30 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Modal Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-slate-950 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-emerald-600 to-amber-500 p-[2px] shadow-glow-emerald flex items-center justify-center">
              <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-amber-300" />
              </div>
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
                <span>Al-Mizan Bio-Scholar AI</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                  Adaptive
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Personalized for Age {profile.age} • Local Temp {weather.temperature}°C ({weather.conditionText})
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={() => setShowKeyInput(!showKeyInput)}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors text-xs flex items-center space-x-1"
              title="Custom Gemini API Key"
            >
              <Key className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">API Key</span>
            </button>
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Optional Gemini API Key Drawer */}
        {showKeyInput && (
          <form onSubmit={handleSaveKey} className="p-4 bg-slate-900 border-b border-white/10 flex items-center gap-2 text-xs">
            <input
              type="password"
              placeholder="Enter Gemini API key (optional, offline mode works by default)"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="flex-1 px-3 py-2 rounded-xl bg-slate-950 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
            />
            <button
              type="submit"
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold"
            >
              Save Key
            </button>
          </form>
        )}

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Query Input Bar */}
          <div className="relative">
            <input
              type="text"
              placeholder="Ask anything (e.g. sleep issues, diet, heat tolerance, fasting, joint health)..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
              className="w-full px-4 py-3.5 pl-11 pr-24 rounded-2xl bg-slate-900/90 border border-white/15 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-500/20"
            />
            <Sparkles className="w-4 h-4 text-emerald-400 absolute left-4 top-4" />
            <button
              onClick={() => handleSearch()}
              disabled={loading || !query.trim()}
              className="absolute right-2.5 top-2.5 px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 disabled:opacity-50 text-white text-xs font-semibold flex items-center space-x-1.5 transition-all shadow-glow-emerald"
            >
              {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
              <span>Consult</span>
            </button>
          </div>

          {/* Quick Preset Prompts */}
          {!result && !loading && (
            <div className="space-y-3">
              <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                Suggested Consultations
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SUGGESTED_QUERIES.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setQuery(item.text);
                        handleSearch(item.text);
                      }}
                      className="p-3 rounded-2xl bg-slate-900/60 hover:bg-slate-800 border border-white/10 hover:border-emerald-500/40 text-left transition-all flex items-start space-x-2.5 group"
                    >
                      <Icon className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                      <span className="text-xs text-slate-300 group-hover:text-white">
                        {item.text}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Loading State */}
          {loading && (
            <div className="py-12 flex flex-col items-center justify-center space-y-3">
              <Loader2 className="w-8 h-8 text-emerald-400 animate-spin" />
              <p className="text-xs text-slate-400 animate-pulse">
                Consulting authentic Hadith references & cross-referencing circadian medical literature...
              </p>
            </div>
          )}

          {/* Consultation Result */}
          {result && !loading && (
            <div className="space-y-5 animate-fadeIn">
              
              <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-950/50 to-teal-950/40 border border-emerald-500/30">
                <span className="text-[10px] uppercase font-bold tracking-wider text-emerald-400">
                  Synthesized Clinical Analysis
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white mt-1">
                  {result.title}
                </h4>
              </div>

              {/* Dual Pillars */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Sunnah Pillar */}
                <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-500/25 space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
                    <BookOpen className="w-4 h-4" />
                    <span>{result.sunnahPillar?.title || 'Islamic Sunnah Rule'}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {result.sunnahPillar?.text}
                  </p>
                  {result.sunnahPillar?.hadith && (
                    <p className="text-[11px] text-emerald-300/80 font-semibold pt-2 border-t border-emerald-500/20">
                      Citation: {result.sunnahPillar.hadith}
                    </p>
                  )}
                </div>

                {/* Science Pillar */}
                <div className="p-4 rounded-2xl bg-cyan-950/30 border border-cyan-500/25 space-y-2">
                  <div className="flex items-center space-x-2 text-xs font-bold text-cyan-400 uppercase tracking-wider">
                    <Microscope className="w-4 h-4" />
                    <span>{result.sciencePillar?.title || 'Medical & Physiological Justification'}</span>
                  </div>
                  <p className="text-xs text-slate-200 leading-relaxed">
                    {result.sciencePillar?.text}
                  </p>
                </div>

              </div>

              {/* Action Steps */}
              {result.actionSteps && (
                <div className="p-4 rounded-2xl bg-slate-900/90 border border-amber-500/30 space-y-2.5">
                  <div className="flex items-center space-x-2 text-xs font-bold text-amber-300 uppercase tracking-wider">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Actionable Daily Protocol</span>
                  </div>
                  <ul className="space-y-2">
                    {result.actionSteps.map((step, idx) => (
                      <li key={idx} className="text-xs text-slate-200 flex items-start space-x-2">
                        <span className="w-4 h-4 rounded-full bg-amber-500/20 text-amber-300 flex items-center justify-center text-[10px] font-bold shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

            </div>
          )}

        </div>

      </div>
    </div>
  );
}

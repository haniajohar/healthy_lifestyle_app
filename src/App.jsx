import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ScheduleView from './components/ScheduleView';
import ClimateHeader from './components/ClimateHeader';
import GuidanceCard from './components/GuidanceCard';
import HabitTracker from './components/HabitTracker';
import SuperfoodsGuide from './components/SuperfoodsGuide';
import AiConsultantModal from './components/AiConsultantModal';
import ProfileModal from './components/ProfileModal';

import { fetchWeatherData } from './services/weatherService';
import { calculatePrayerTimes } from './services/prayerService';
import { generateDailyRecommendations } from './services/recommendationEngine';
import { GUIDANCE_DATABASE } from './data/guidanceDatabase';

import { 
  Sparkles, 
  BookOpen, 
  Search, 
  CalendarDays,
  User,
  MapPin,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

export default function App() {
  // 1. User Profile State (persisted in localStorage)
  const [profile, setProfile] = useState(() => {
    const saved = localStorage.getItem('mizan_profile_v2');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return {
      age: 26,
      gender: 'male',
      city: 'Mecca',
      country: 'Saudi Arabia',
      lat: 21.3891,
      lon: 39.8579
    };
  });

  // 2. Navigation State (Schedule-first by default)
  const [activeTab, setActiveTab] = useState('schedule');
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [aiModalOpen, setAiModalOpen] = useState(false);

  // 3. Environmental & Schedule States
  const [weather, setWeather] = useState(null);
  const [prayerData, setPrayerData] = useState(null);
  const [loading, setLoading] = useState(true);

  // 4. Completed Schedule IDs (persisted)
  const [completedScheduleIds, setCompletedScheduleIds] = useState(() => {
    const saved = localStorage.getItem('mizan_completed_schedule');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {}
    }
    return [];
  });

  // 5. Codex Tab Filter & Search State
  const [codexCategory, setCodexCategory] = useState('All');
  const [codexSearch, setCodexSearch] = useState('');

  // Persist Profile
  useEffect(() => {
    localStorage.setItem('mizan_profile_v2', JSON.stringify(profile));
  }, [profile]);

  // Persist Completed Schedule
  useEffect(() => {
    localStorage.setItem('mizan_completed_schedule', JSON.stringify(completedScheduleIds));
  }, [completedScheduleIds]);

  // Load Weather & Calculate Prayer Times
  const loadEnvironmentalData = async () => {
    setLoading(true);
    try {
      const wData = await fetchWeatherData(profile.lat, profile.lon);
      const pData = calculatePrayerTimes(profile.lat, profile.lon);
      setWeather(wData);
      setPrayerData(pData);
    } catch (err) {
      console.error('Error fetching environment data:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnvironmentalData();
  }, [profile.lat, profile.lon]);

  // Generate Synthesized Schedule & Recommendations
  const recommendations = weather && prayerData
    ? generateDailyRecommendations({ profile, weather, prayerTimes: prayerData })
    : null;

  // Toggle Schedule Item Completion
  const handleToggleScheduleItem = (id) => {
    setCompletedScheduleIds(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  // Filter Codex items
  const filteredCodex = GUIDANCE_DATABASE.filter(item => {
    const matchesCat = codexCategory === 'All' || item.category === codexCategory;
    const matchesSearch = !codexSearch.trim() || 
      item.title.toLowerCase().includes(codexSearch.toLowerCase()) ||
      item.hadith.toLowerCase().includes(codexSearch.toLowerCase()) ||
      item.scientificMechanism.toLowerCase().includes(codexSearch.toLowerCase());
    return matchesCat && matchesSearch;
  });

  const codexCategories = ['All', ...new Set(GUIDANCE_DATABASE.map(x => x.category))];

  return (
    <div className="min-h-screen bg-mizan-pattern text-slate-100 flex flex-col selection:bg-emerald-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar
        profile={profile}
        weather={weather}
        prayerData={prayerData}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onOpenProfile={() => setProfileModalOpen(true)}
        onOpenAiConsultant={() => setAiModalOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        {loading ? (
          <div className="min-h-[60vh] flex flex-col items-center justify-center space-y-4">
            <div className="w-12 h-12 rounded-full border-4 border-emerald-500/20 border-t-emerald-400 animate-spin" />
            <p className="text-sm text-slate-400 animate-pulse">
              Measuring local environmental conditions and generating your custom daily schedule...
            </p>
          </div>
        ) : (
          <div className="space-y-8">
            
            {/* Quick Profile Modifier Bar */}
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-white/10 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-300">
                <span className="font-semibold text-emerald-400 flex items-center space-x-1">
                  <User className="w-3.5 h-3.5" />
                  <span>Profile Active:</span>
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-white/10 font-bold text-white">
                  {profile.age} Years Old
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-white/10 font-bold text-amber-300 capitalize">
                  {profile.gender}
                </span>
                <span className="px-2.5 py-1 rounded-lg bg-slate-800 border border-white/10 text-white flex items-center space-x-1">
                  <MapPin className="w-3 h-3 text-cyan-400" />
                  <span>{profile.city} ({weather?.temperature}°C, {weather?.conditionText})</span>
                </span>
              </div>

              <button
                onClick={() => setProfileModalOpen(true)}
                className="px-3.5 py-1.5 rounded-xl bg-emerald-600/30 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/40 text-xs font-semibold transition-all"
              >
                Modify Age, Gender or Location ✎
              </button>
            </div>

            {/* TAB 1: COMPLETE MORNING-TO-NIGHT SCHEDULE (PRIMARY) */}
            {activeTab === 'schedule' && recommendations && (
              <ScheduleView
                schedule={recommendations.schedule}
                bioProfile={recommendations.bioProfile}
                weather={weather}
                onOpenProfile={() => setProfileModalOpen(true)}
                onToggleScheduleItem={handleToggleScheduleItem}
                completedIds={completedScheduleIds}
              />
            )}

            {/* TAB 2: ENVIRONMENTAL HEALTH DIAGNOSTICS */}
            {activeTab === 'climate' && recommendations && (
              <div className="space-y-8">
                <ClimateHeader
                  weather={weather}
                  prayerData={prayerData}
                  profile={profile}
                  recommendationData={recommendations}
                  onOpenProfile={() => setProfileModalOpen(true)}
                />

                {/* Priority Guidance Cards for Current Climate */}
                <div className="space-y-4">
                  <h3 className="text-lg font-bold text-white flex items-center space-x-2">
                    <ShieldCheck className="w-5 h-5 text-emerald-400" />
                    <span>Key Environmental Health Rules for Today</span>
                  </h3>
                  <div className="grid grid-cols-1 gap-4">
                    {recommendations.topGuidance.map((item) => (
                      <GuidanceCard key={item.id} item={item} />
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: ISLAMIC RULES & MEDICAL SCIENCE CODEX */}
            {activeTab === 'codex' && (
              <div className="space-y-6">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center space-x-2 text-xs uppercase tracking-wider text-emerald-400 font-semibold">
                      <BookOpen className="w-3.5 h-3.5" />
                      <span>Knowledge Base (No Scripture Verses)</span>
                    </div>
                    <h2 className="text-xl sm:text-2xl font-bold text-white mt-1">
                      Islamic Wellness Rules × Medical Science
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                      Clear rules for hydration, portion sizing, sleep postures, and physical vitality explained through human physiology.
                    </p>
                  </div>

                  <div className="relative w-full md:w-72">
                    <input
                      type="text"
                      placeholder="Search rules, physiology, digestion..."
                      value={codexSearch}
                      onChange={(e) => setCodexSearch(e.target.value)}
                      className="w-full px-3.5 py-2 pl-9 rounded-xl bg-slate-900 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                    />
                    <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3" />
                  </div>
                </div>

                {/* Categories */}
                <div className="flex overflow-x-auto no-scrollbar space-x-2 pb-1">
                  {codexCategories.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => setCodexCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                        codexCategory === cat 
                          ? 'bg-emerald-600 text-white shadow-glow-emerald' 
                          : 'bg-slate-900/80 text-slate-400 hover:text-white border border-white/10'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-5">
                  {filteredCodex.map((item) => (
                    <GuidanceCard key={item.id} item={item} expandedByDefault={true} />
                  ))}
                </div>
              </div>
            )}

            {/* TAB 4: SUNNAH SUPERFOODS */}
            {activeTab === 'superfoods' && (
              <SuperfoodsGuide weather={weather} />
            )}

            {/* TAB 5: HABIT DISCIPLINE TRACKER */}
            {activeTab === 'habits' && (
              <HabitTracker />
            )}

          </div>
        )}

      </main>

      {/* Modern Clean Footer (Without Quranic Verses) */}
      <footer className="mt-16 border-t border-white/10 bg-slate-950/80 py-8 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-serif font-bold text-slate-300 text-sm tracking-wider">
            AL-MIZAN • الميزان
          </p>
          <p className="max-w-2xl mx-auto text-[11px] leading-relaxed text-slate-400">
            A practical lifestyle engine harmonizing human age, gender, local climate diagnostics, authentic Islamic wellness rules, and clinical physiology.
          </p>
          <p className="text-[10px] text-slate-600 pt-2">
            Built for health discipline, habit building, and circadian optimization. Consult qualified medical specialists for clinical diagnosis.
          </p>
        </div>
      </footer>

      {/* Modals */}
      <ProfileModal
        isOpen={profileModalOpen}
        onClose={() => setProfileModalOpen(false)}
        profile={profile}
        onSaveProfile={(newProf) => setProfile(newProf)}
      />

      <AiConsultantModal
        isOpen={aiModalOpen}
        onClose={() => setAiModalOpen(false)}
        profile={profile}
        weather={weather || { temperature: 28, conditionText: 'Clear', humidity: 50, uvIndex: 6, aqi: 45 }}
      />

    </div>
  );
}

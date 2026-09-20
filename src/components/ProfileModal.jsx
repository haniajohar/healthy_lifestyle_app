import React, { useState } from 'react';
import { 
  X, 
  MapPin, 
  User, 
  Navigation, 
  Search, 
  Check, 
  Compass, 
  Sparkles,
  Loader2
} from 'lucide-react';
import { PREDEFINED_LOCATIONS, searchCities, reverseGeocode } from '../services/weatherService';

export default function ProfileModal({ isOpen, onClose, profile, onSaveProfile }) {
  if (!isOpen) return null;

  const [age, setAge] = useState(profile.age || 28);
  const [gender, setGender] = useState(profile.gender || 'male');
  const [city, setCity] = useState(profile.city || 'Mecca');
  const [country, setCountry] = useState(profile.country || 'Saudi Arabia');
  const [lat, setLat] = useState(profile.lat || 21.3891);
  const [lon, setLon] = useState(profile.lon || 39.8579);
  
  const [searchQuery, setSearchQuery] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [gpsLoading, setGpsLoading] = useState(false);

  const handleSearch = async (e) => {
    const val = e.target.value;
    setSearchQuery(val);
    if (val.trim().length >= 2) {
      setSearching(true);
      const results = await searchCities(val);
      setSearchResults(results);
      setSearching(false);
    } else {
      setSearchResults([]);
    }
  };

  const handleSelectLocation = (loc) => {
    setCity(loc.name);
    setCountry(loc.country || '');
    setLat(loc.lat);
    setLon(loc.lon);
    setSearchQuery('');
    setSearchResults([]);
  };

  const handleUseGps = () => {
    if (!navigator.geolocation) {
      alert('Geolocation is not supported by your browser.');
      return;
    }

    setGpsLoading(true);
    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        const uLat = pos.coords.latitude;
        const uLon = pos.coords.longitude;
        const geoInfo = await reverseGeocode(uLat, uLon);
        setCity(geoInfo.name);
        setCountry(geoInfo.country);
        setLat(uLat);
        setLon(uLon);
        setGpsLoading(false);
      },
      (err) => {
        console.warn('GPS failed:', err);
        setGpsLoading(false);
        alert('Could not retrieve GPS coordinates. You can select a city manually from the list or search.');
      },
      { timeout: 10000 }
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSaveProfile({
      age: parseInt(age, 10),
      gender,
      city,
      country,
      lat,
      lon,
      focus: profile.focus || []
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-lg rounded-3xl border border-emerald-500/30 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-slate-950 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <User className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white">
                Enter Your Details
              </h3>
              <p className="text-xs text-slate-400">
                Al-Mizan builds your morning-to-night schedule based on your Age, Gender & Location.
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

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-5 sm:p-6 overflow-y-auto space-y-6 flex-1">
          
          {/* Gender Selector */}
          <div className="space-y-2">
            <label className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
              Select Gender
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setGender('male')}
                className={`py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold border transition-all flex items-center justify-center space-x-2 ${
                  gender === 'male'
                    ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200 shadow-glow-emerald'
                    : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                <span>Brother / Male</span>
                {gender === 'male' && <Check className="w-4 h-4 text-emerald-400" />}
              </button>

              <button
                type="button"
                onClick={() => setGender('female')}
                className={`py-3 px-4 rounded-2xl text-xs sm:text-sm font-bold border transition-all flex items-center justify-center space-x-2 ${
                  gender === 'female'
                    ? 'bg-emerald-600/30 border-emerald-400 text-emerald-200 shadow-glow-emerald'
                    : 'bg-slate-900 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                <span>Sister / Female</span>
                {gender === 'female' && <Check className="w-4 h-4 text-emerald-400" />}
              </button>
            </div>
            <p className="text-[11px] text-slate-500">
              Affects hydration target, metabolic calculations, and physiological recommendations.
            </p>
          </div>

          {/* Age Section */}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <label className="text-xs font-semibold uppercase tracking-wider text-emerald-400">
                Your Age
              </label>
              <span className="text-sm font-bold text-white bg-slate-900 px-3 py-1 rounded-xl border border-white/10">
                {age} Years Old
              </span>
            </div>

            <input
              type="range"
              min="12"
              max="85"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
            />
            
            <div className="flex justify-between text-[11px] text-slate-500 font-medium">
              <span>12 (Youth)</span>
              <span>25 (Young Adult)</span>
              <span>45 (Mature)</span>
              <span>65+ (Senior)</span>
            </div>
          </div>

          {/* Area / Location Section */}
          <div className="space-y-3">
            <label className="text-xs font-semibold uppercase tracking-wider text-emerald-400 flex items-center space-x-1.5">
              <MapPin className="w-3.5 h-3.5" />
              <span>Area / Location (Weather & Solar Rhythm)</span>
            </label>

            {/* Current Active Location Display */}
            <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-white/10 flex items-center justify-between">
              <div className="flex items-center space-x-2.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                <div>
                  <p className="text-sm font-bold text-white">{city} {country ? `, ${country}` : ''}</p>
                  <p className="text-[11px] text-slate-400">Lat: {lat.toFixed(3)}, Lon: {lon.toFixed(3)}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleUseGps}
                disabled={gpsLoading}
                className="flex items-center space-x-1.5 px-3 py-1.5 rounded-xl bg-emerald-600/30 hover:bg-emerald-600/50 border border-emerald-500/40 text-emerald-300 text-xs font-semibold transition-all"
              >
                {gpsLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Navigation className="w-3.5 h-3.5" />}
                <span>Auto GPS</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search any city or area in the world..."
                value={searchQuery}
                onChange={handleSearch}
                className="w-full px-3.5 py-2.5 pl-9 rounded-xl bg-slate-900 border border-white/10 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-3.5" />
              {searching && <Loader2 className="w-3.5 h-3.5 text-emerald-400 animate-spin absolute right-3 top-3.5" />}
            </div>

            {/* Search Results Dropdown */}
            {searchResults.length > 0 && (
              <div className="rounded-xl bg-slate-900 border border-emerald-500/30 overflow-hidden divide-y divide-white/5 max-h-36 overflow-y-auto">
                {searchResults.map((res, i) => (
                  <button
                    type="button"
                    key={i}
                    onClick={() => handleSelectLocation(res)}
                    className="w-full px-3.5 py-2 text-left text-xs hover:bg-slate-800 text-slate-200 hover:text-emerald-300 flex items-center justify-between"
                  >
                    <span>{res.name} {res.country ? `(${res.country})` : ''}</span>
                    <span className="text-[10px] text-slate-500">{res.lat.toFixed(2)}, {res.lon.toFixed(2)}</span>
                  </button>
                ))}
              </div>
            )}

            {/* Predefined Quick Selectors */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-400 uppercase font-semibold">Popular Areas</span>
              <div className="flex flex-wrap gap-1.5">
                {PREDEFINED_LOCATIONS.slice(0, 8).map((loc) => (
                  <button
                    type="button"
                    key={loc.name}
                    onClick={() => handleSelectLocation(loc)}
                    className={`text-[11px] px-2.5 py-1 rounded-lg border transition-all ${
                      city === loc.name 
                        ? 'bg-emerald-600/30 border-emerald-500 text-emerald-300 font-bold' 
                        : 'bg-slate-900/60 border-white/10 text-slate-400 hover:text-white'
                    }`}
                  >
                    {loc.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Submit */}
          <div className="pt-4 border-t border-white/10 flex items-center justify-end space-x-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs text-slate-400 hover:text-white"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-glow-emerald transition-all"
            >
              Generate Complete Schedule →
            </button>
          </div>

        </form>

      </div>
    </div>
  );
}

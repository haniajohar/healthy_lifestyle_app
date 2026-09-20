// Open-Meteo and OpenStreetMap geocoding integration

export const PREDEFINED_LOCATIONS = [
  { name: 'Mecca', country: 'Saudi Arabia', lat: 21.3891, lon: 39.8579, timezone: 'Asia/Riyadh' },
  { name: 'Medina', country: 'Saudi Arabia', lat: 24.5247, lon: 39.5692, timezone: 'Asia/Riyadh' },
  { name: 'Cairo', country: 'Egypt', lat: 30.0444, lon: 31.2357, timezone: 'Africa/Cairo' },
  { name: 'Istanbul', country: 'Turkey', lat: 41.0082, lon: 28.9784, timezone: 'Europe/Istanbul' },
  { name: 'Karachi', country: 'Pakistan', lat: 24.8607, lon: 67.0011, timezone: 'Asia/Karachi' },
  { name: 'Lahore', country: 'Pakistan', lat: 31.5204, lon: 74.3587, timezone: 'Asia/Karachi' },
  { name: 'Islamabad', country: 'Pakistan', lat: 33.6844, lon: 73.0479, timezone: 'Asia/Karachi' },
  { name: 'Dubai', country: 'United Arab Emirates', lat: 25.2048, lon: 55.2708, timezone: 'Asia/Dubai' },
  { name: 'Riyadh', country: 'Saudi Arabia', lat: 24.7136, lon: 46.6753, timezone: 'Asia/Riyadh' },
  { name: 'London', country: 'United Kingdom', lat: 51.5074, lon: -0.1278, timezone: 'Europe/London' },
  { name: 'New York', country: 'United States', lat: 40.7128, lon: -74.0060, timezone: 'America/New_York' },
  { name: 'Toronto', country: 'Canada', lat: 43.6532, lon: -79.3832, timezone: 'America/Toronto' },
  { name: 'Kuala Lumpur', country: 'Malaysia', lat: 3.1390, lon: 101.6869, timezone: 'Asia/Kuala_Lumpur' },
  { name: 'Jakarta', country: 'Indonesia', lat: -6.2088, lon: 106.8456, timezone: 'Asia/Jakarta' },
  { name: 'Paris', country: 'France', lat: 48.8566, lon: 2.3522, timezone: 'Europe/Paris' },
  { name: 'Sydney', country: 'Australia', lat: -33.8688, lon: 151.2093, timezone: 'Australia/Sydney' },
];

export async function fetchWeatherData(lat, lon) {
  try {
    const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,uv_index,is_day&daily=temperature_2m_max,temperature_2m_min,sunrise,sunset,uv_index_max&timezone=auto`;
    const aqiUrl = `https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${lat}&longitude=${lon}&current=european_aqi,us_aqi,pm2_5,pm10`;

    const [weatherRes, aqiRes] = await Promise.all([
      fetch(weatherUrl).then(res => res.json()),
      fetch(aqiUrl).then(res => res.json()).catch(() => null)
    ]);

    const current = weatherRes.current || {};
    const daily = weatherRes.daily || {};

    const temp = Math.round(current.temperature_2m ?? 26);
    const feelsLike = Math.round(current.apparent_temperature ?? temp);
    const humidity = Math.round(current.relative_humidity_2m ?? 50);
    const windSpeed = Math.round(current.wind_speed_10m ?? 12);
    const uvIndex = current.uv_index ?? (daily.uv_index_max?.[0] ?? 5);
    const weatherCode = current.weather_code ?? 0;
    const isDay = current.is_day === 1;

    const usAqi = aqiRes?.current?.us_aqi ?? 42;
    const pm25 = aqiRes?.current?.pm2_5 ?? 10.5;

    const condition = decodeWeatherCode(weatherCode);

    // Determine Climate Category
    let climateType = 'temperate';
    if (temp >= 36) {
      climateType = humidity > 60 ? 'extreme-humid-heat' : 'extreme-dry-heat';
    } else if (temp >= 30) {
      climateType = humidity > 60 ? 'warm-humid' : 'warm-dry';
    } else if (temp <= 5) {
      climateType = 'freezing-cold';
    } else if (temp <= 16) {
      climateType = 'cool-chilly';
    }

    return {
      temperature: temp,
      feelsLike: feelsLike,
      humidity: humidity,
      windSpeed: windSpeed,
      uvIndex: uvIndex,
      weatherCode: weatherCode,
      conditionText: condition.text,
      conditionIcon: condition.icon,
      isDay: isDay,
      aqi: usAqi,
      aqiLabel: getAqiLabel(usAqi),
      pm25: pm25,
      highTemp: Math.round(daily.temperature_2m_max?.[0] ?? temp + 4),
      lowTemp: Math.round(daily.temperature_2m_min?.[0] ?? temp - 6),
      sunrise: daily.sunrise?.[0] ? daily.sunrise[0].split('T')[1]?.slice(0, 5) : '05:30',
      sunset: daily.sunset?.[0] ? daily.sunset[0].split('T')[1]?.slice(0, 5) : '18:45',
      climateType: climateType
    };
  } catch (err) {
    console.warn('Weather API failed, using intelligent simulation fallback:', err);
    return getFallbackWeather();
  }
}

export async function searchCities(query) {
  if (!query || query.trim().length < 2) return [];

  // Check predefined first
  const qLower = query.toLowerCase();
  const localMatches = PREDEFINED_LOCATIONS.filter(
    loc => loc.name.toLowerCase().includes(qLower) || loc.country.toLowerCase().includes(qLower)
  );

  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5&addressdetails=1`
    );
    if (!res.ok) return localMatches;
    const data = await res.json();
    
    const apiResults = data.map(item => ({
      name: item.name || item.display_name.split(',')[0],
      country: item.address?.country || '',
      fullName: item.display_name,
      lat: parseFloat(item.lat),
      lon: parseFloat(item.lon),
    }));

    return [...localMatches, ...apiResults.filter(api => !localMatches.some(loc => loc.name.toLowerCase() === api.name.toLowerCase()))];
  } catch (e) {
    return localMatches;
  }
}

export async function reverseGeocode(lat, lon) {
  try {
    const res = await fetch(
      `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}&zoom=10`
    );
    if (!res.ok) throw new Error('Geocoding failed');
    const data = await res.json();
    const city = data.address?.city || data.address?.town || data.address?.state || 'Current Location';
    const country = data.address?.country || '';
    return { name: city, country: country, lat, lon };
  } catch (err) {
    return { name: 'Local Area', country: '', lat, lon };
  }
}

function decodeWeatherCode(code) {
  if (code === 0) return { text: 'Clear Sky', icon: 'Sun' };
  if (code === 1 || code === 2) return { text: 'Partly Cloudy', icon: 'CloudSun' };
  if (code === 3) return { text: 'Overcast', icon: 'Cloud' };
  if (code >= 45 && code <= 48) return { text: 'Fog / Mist', icon: 'CloudFog' };
  if (code >= 51 && code <= 55) return { text: 'Light Drizzle', icon: 'CloudDrizzle' };
  if (code >= 61 && code <= 65) return { text: 'Rain Shower', icon: 'CloudRain' };
  if (code >= 71 && code <= 77) return { text: 'Snowfall', icon: 'Snowflake' };
  if (code >= 80 && code <= 82) return { text: 'Heavy Rain', icon: 'CloudRainWind' };
  if (code >= 95) return { text: 'Thunderstorm', icon: 'CloudLightning' };
  return { text: 'Clear', icon: 'Sun' };
}

function getAqiLabel(aqi) {
  if (aqi <= 50) return { text: 'Good', color: 'emerald' };
  if (aqi <= 100) return { text: 'Moderate', color: 'amber' };
  if (aqi <= 150) return { text: 'Unhealthy for Sensitive Groups', color: 'orange' };
  if (aqi <= 200) return { text: 'Unhealthy', color: 'red' };
  return { text: 'Hazardous', color: 'purple' };
}

function getFallbackWeather() {
  return {
    temperature: 28,
    feelsLike: 30,
    humidity: 55,
    windSpeed: 14,
    uvIndex: 7,
    weatherCode: 1,
    conditionText: 'Sunny & Pleasant',
    conditionIcon: 'Sun',
    isDay: true,
    aqi: 45,
    aqiLabel: { text: 'Good', color: 'emerald' },
    pm25: 12,
    highTemp: 32,
    lowTemp: 22,
    sunrise: '05:42',
    sunset: '18:35',
    climateType: 'warm-dry'
  };
}

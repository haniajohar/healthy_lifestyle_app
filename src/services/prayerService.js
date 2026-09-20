// Prayer Times Astronomical Calculator and Solar Rhythm Engine

export function calculatePrayerTimes(lat, lon, date = new Date(), timezoneOffset = null) {
  // Use solar declination and equation of time
  const offset = timezoneOffset !== null ? timezoneOffset : -date.getTimezoneOffset() / 60;
  
  const dayOfYear = getDayOfYear(date);
  
  // Solar coordinates calculation
  const b = (2 * Math.PI * (dayOfYear - 81)) / 365;
  const eot = 9.87 * Math.sin(2 * b) - 7.53 * Math.cos(b) - 1.5 * Math.sin(b); // minutes
  const solarDec = 23.45 * Math.sin((2 * Math.PI / 365) * (dayOfYear - 81)) * (Math.PI / 180); // radians
  
  const latRad = lat * (Math.PI / 180);
  
  // Solar Noon (Dhuhr)
  const solarNoonHours = 12 + offset - (lon / 15) - (eot / 60);
  
  // Angles for calculations (MWL standard: Fajr 18°, Isha 17°)
  const fajrAngle = 18 * (Math.PI / 180);
  const sunriseAngle = 0.833 * (Math.PI / 180);
  const ishaAngle = 17 * (Math.PI / 180);
  
  // Hour angles
  const calcHourAngle = (angle) => {
    const cosHA = (-Math.sin(angle) - Math.sin(latRad) * Math.sin(solarDec)) / 
                  (Math.cos(latRad) * Math.cos(solarDec));
    if (cosHA < -1) return Math.PI; // Sun doesn't set
    if (cosHA > 1) return 0; // Sun doesn't rise
    return Math.acos(cosHA);
  };
  
  // Asr hour angle (Shafi'i shadow factor = 1)
  const asrShadow = 1;
  const asrAlt = Math.atan(1 / (asrShadow + Math.tan(Math.abs(latRad - solarDec))));
  const asrHA = Math.acos(
    (Math.sin(asrAlt) - Math.sin(latRad) * Math.sin(solarDec)) / 
    (Math.cos(latRad) * Math.cos(solarDec))
  );

  const sunriseHA = calcHourAngle(sunriseAngle);
  const fajrHA = calcHourAngle(fajrAngle);
  const ishaHA = calcHourAngle(ishaAngle);

  // Time in hours
  const fajrTime = solarNoonHours - (fajrHA * 180 / Math.PI) / 15;
  const sunriseTime = solarNoonHours - (sunriseHA * 180 / Math.PI) / 15;
  const dhuhrTime = solarNoonHours + (2 / 60); // 2 minutes past zenith
  const asrTime = solarNoonHours + (asrHA * 180 / Math.PI) / 15;
  const maghribTime = solarNoonHours + (sunriseHA * 180 / Math.PI) / 15;
  const ishaTime = solarNoonHours + (ishaHA * 180 / Math.PI) / 15;

  const prayers = [
    { id: 'fajr', name: 'Fajr', nameAr: 'الفجر', time: formatHours(fajrTime), decimal: fajrTime, icon: 'Sunrise' },
    { id: 'sunrise', name: 'Sunrise', nameAr: 'الشروق', time: formatHours(sunriseTime), decimal: sunriseTime, icon: 'SunMedium', isPrayer: false },
    { id: 'dhuhr', name: 'Dhuhr', nameAr: 'الظهر', time: formatHours(dhuhrTime), decimal: dhuhrTime, icon: 'Sun' },
    { id: 'asr', name: 'Asr', nameAr: 'العصر', time: formatHours(asrTime), decimal: asrTime, icon: 'Sunset' },
    { id: 'maghrib', name: 'Maghrib', nameAr: 'المغرب', time: formatHours(maghribTime), decimal: maghribTime, icon: 'Moon' },
    { id: 'isha', name: 'Isha', nameAr: 'العشاء', time: formatHours(ishaTime), decimal: ishaTime, icon: 'Sparkles' },
  ];

  // Calculate current and next prayer
  const now = date;
  const nowDecimal = now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600;

  let nextPrayer = prayers[0];
  let prevPrayer = prayers[prayers.length - 1];
  let timeUntilMinutes = 0;

  for (let i = 0; i < prayers.length; i++) {
    if (nowDecimal < prayers[i].decimal) {
      nextPrayer = prayers[i];
      prevPrayer = i === 0 ? prayers[prayers.length - 1] : prayers[i - 1];
      timeUntilMinutes = Math.round((prayers[i].decimal - nowDecimal) * 60);
      break;
    }
    if (i === prayers.length - 1) {
      // Past Isha, next is Fajr tomorrow
      nextPrayer = prayers[0];
      prevPrayer = prayers[i];
      timeUntilMinutes = Math.round(((24 - nowDecimal) + prayers[0].decimal) * 60);
    }
  }

  // Calculate Solar Cycle Progress (from Sunrise to Sunset)
  let solarProgress = 0;
  if (nowDecimal >= sunriseTime && nowDecimal <= maghribTime) {
    solarProgress = Math.round(((nowDecimal - sunriseTime) / (maghribTime - sunriseTime)) * 100);
  } else if (nowDecimal > maghribTime) {
    solarProgress = 100;
  }

  // Calculate Qaylulah (Sunnah midday restorative nap) optimal window
  // Historically ~20-30 minutes before or right after Dhuhr
  const qaylulahStart = formatHours(dhuhrTime - 0.75); // 45 min before Dhuhr
  const qaylulahEnd = formatHours(dhuhrTime + 0.75);   // 45 min after Dhuhr

  // Calculate Tahajjud (Last third of night)
  const nightLength = (24 - maghribTime) + fajrTime;
  const lastThirdStart = (maghribTime + (2 * nightLength / 3)) % 24;
  const tahajjudWindow = `${formatHours(lastThirdStart)} - ${formatHours(fajrTime - 0.25)}`;

  return {
    prayers,
    nextPrayer,
    prevPrayer,
    timeUntilMinutes,
    solarProgress,
    qaylulahWindow: `${qaylulahStart} - ${qaylulahEnd}`,
    tahajjudWindow,
    sunrise: formatHours(sunriseTime),
    sunset: formatHours(maghribTime),
  };
}

function getDayOfYear(date) {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date - start;
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
}

function formatHours(decimalHours) {
  let h = Math.floor(decimalHours);
  let m = Math.round((decimalHours - h) * 60);
  if (m === 60) {
    h += 1;
    m = 0;
  }
  h = ((h % 24) + 24) % 24;
  const period = h >= 12 ? 'PM' : 'AM';
  const displayH = h % 12 === 0 ? 12 : h % 12;
  const displayM = m < 10 ? `0${m}` : m;
  return `${displayH}:${displayM} ${period}`;
}

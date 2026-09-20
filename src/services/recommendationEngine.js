// Recommendation Engine: Age × Gender × Area Climate × Islamic Rules × Scientific Advantages

import { GUIDANCE_DATABASE } from '../data/guidanceDatabase';
import { SUPERFOODS_DATABASE } from '../data/superfoodsDatabase';

export function generateDailyRecommendations({ profile, weather, prayerTimes }) {
  const age = profile.age || 28;
  const gender = profile.gender || 'male';
  const ageGroup = getAgeGroup(age);
  const climateType = weather.climateType || 'temperate';
  const temp = weather.temperature;
  const humidity = weather.humidity;
  const uv = weather.uvIndex;
  const aqi = weather.aqi;

  // 1. Gender-specific and climate-specific hydration target (liters)
  const baseHydration = gender === 'male' ? 3.5 : 2.8;
  const climateExtra = temp >= 34 ? 1.0 : temp >= 28 ? 0.5 : 0;
  const dailyHydrationTarget = (baseHydration + climateExtra).toFixed(1);

  // 2. Climate Alerts & Diagnostics
  const climateAlerts = [];
  if (temp >= 35) {
    climateAlerts.push({
      type: 'critical',
      title: `Extreme Heat Environment (${temp}°C in ${profile.city})`,
      description: `High thermal load detected. Applying the Islamic rule of avoiding exertion during peak midday heat and delaying intensive tasks until cooler hours.`,
      icon: 'Flame'
    });
  } else if (temp <= 8) {
    climateAlerts.push({
      type: 'warning',
      title: `Cold Weather Environment (${temp}°C in ${profile.city})`,
      description: `Dry cold air accelerates invisible dehydration. Applying Islamic rule of warming morning hydration and thorough wudhu with warm water to prevent joint stiffness.`,
      icon: 'Snowflake'
    });
  }

  if (uv >= 7) {
    climateAlerts.push({
      type: 'warning',
      title: `High UV Radiation Index (${uv})`,
      description: `Direct sun exposure is harmful between 11:30 AM and 3:30 PM. Schedule your purposeful outdoor walking around dawn or late afternoon.`,
      icon: 'Sun'
    });
  }

  if (aqi >= 120) {
    climateAlerts.push({
      type: 'warning',
      title: `Elevated Air Pollutants (AQI: ${aqi})`,
      description: `Air quality requires proactive airway protection. Apply the Islamic rule of deep nasal cleansing (Istinshaq) during ablution to flush microparticulates.`,
      icon: 'Wind'
    });
  }

  // 3. Complete Personalized Morning-to-Night Schedule
  const morningToNightSchedule = buildFullDailySchedule({
    prayerTimes,
    weather,
    age,
    gender,
    ageGroup,
    dailyHydrationTarget
  });

  // 4. Bio-Profile Summary
  const bioProfile = {
    age,
    gender,
    ageGroup,
    hydrationTarget: `${dailyHydrationTarget} Liters`,
    summary: `${gender === 'male' ? 'Male' : 'Female'}, ${age} years old • ${weather.temperature}°C (${weather.conditionText}) in ${profile.city}`
  };

  return {
    bioProfile,
    climateAlerts,
    schedule: morningToNightSchedule,
    topGuidance: GUIDANCE_DATABASE.slice(0, 5),
    recommendedSuperfoods: getRecommendedSuperfoods(weather, ageGroup),
    climateSummary: {
      temp,
      feelsLike: weather.feelsLike,
      humidity,
      uv,
      aqi,
      climateType
    }
  };
}

export function getAgeGroup(age) {
  if (age <= 19) return 'Teens';
  if (age <= 35) return 'Young Adults';
  if (age <= 55) return 'Mature Adults';
  return 'Seniors';
}

function buildFullDailySchedule({ prayerTimes, weather, age, gender, ageGroup, dailyHydrationTarget }) {
  const p = prayerTimes;
  const temp = weather.temperature;
  const isHeat = temp >= 32;

  const fajrTime = p.prayers?.find(x => x.id === 'fajr')?.time || '05:00 AM';
  const sunriseTime = p.sunrise || '06:15 AM';
  const dhuhrTime = p.prayers?.find(x => x.id === 'dhuhr')?.time || '12:30 PM';
  const asrTime = p.prayers?.find(x => x.id === 'asr')?.time || '04:15 PM';
  const maghribTime = p.prayers?.find(x => x.id === 'maghrib')?.time || '06:30 PM';
  const ishaTime = p.prayers?.find(x => x.id === 'isha')?.time || '08:00 PM';

  return [
    {
      id: 'sch-1',
      timeSlot: fajrTime,
      periodTag: 'Morning (Dawn)',
      title: 'Dawn Awakening, Nasal Cleansing & First Hydration',
      islamicRule: 'Early morning rising at dawn; sitting down for hydration in three deliberate pauses; performing thorough ablution (wudhu) with nasal irrigation.',
      scientificAdvantage: 'Retinal photoreceptors register dawn photons to trigger the Cortisol Awakening Response (CAR), immediately elevating cognitive focus and metabolic rate. Seated hydration prevents sudden vagus nerve shock and allows smooth renal osmolar balance. Nasal hydrotherapy flushes nocturnal mucosal pathogens and allergen buildup.',
      userGuidance: `At age ${age} (${gender}), begin with 350-400ml room-temperature water. Sit down comfortably and take 3 sips. Avoid chilled water in morning.`,
      icon: 'Sunrise',
      completed: false
    },
    {
      id: 'sch-2',
      timeSlot: sunriseTime,
      periodTag: 'Morning',
      title: 'Morning Natural Light Exposure & Purposeful Walk',
      islamicRule: 'Commencing the day early (Bukur) and purposeful, upright brisk walking posture without lethargy.',
      scientificAdvantage: 'Exposing eyes to 15 minutes of direct morning daylight suppresses residual pineal melatonin and sets the master circadian clock (SCN) for peak daytime alertness. Brisk walking engages posterior chain gluteal stabilizers, lowers insulin resistance, and prompts mitochondrial biogenesis.',
      userGuidance: `Take a 15-20 minute brisk walk outside before UV radiation peaks. Keep shoulders back and posture aligned.`,
      icon: 'Sun',
      completed: false
    },
    {
      id: 'sch-3',
      timeSlot: '08:30 AM',
      periodTag: 'Morning',
      title: 'Balanced Sustained Fuel & High-Focus Work Block',
      islamicRule: 'Nutritional balance with wholesome foods (dates, whole grains/oats, pure honey, olive oil); avoiding overeating.',
      scientificAdvantage: 'Combining complex dietary fiber (beta-glucans) with healthy fats slows gastric emptying, preventing mid-morning reactive hypoglycemia and executive fatigue.',
      userGuidance: `Enjoy a light breakfast: whole oats or whole-grain bread with 1 tbsp extra virgin olive oil, 3 dates, and herbal tea or water.`,
      icon: 'Coffee',
      completed: false
    },
    {
      id: 'sch-4',
      timeSlot: dhuhrTime,
      periodTag: 'Afternoon',
      title: 'Midday Re-centering & The 1/3 Gastric Rule Lunch',
      islamicRule: 'Strictly dividing stomach capacity into 1/3 solid food, 1/3 liquid, and 1/3 empty space for effortless respiration.',
      scientificAdvantage: 'The human stomach has limited volume. Overfilling spikes intragastric pressure, triggering acid reflux (GERD) and postprandial somnolence (food coma). Leaving 1/3 empty gives leptin satiety hormones 15-20 minutes to reach the hypothalamus.',
      userGuidance: isHeat 
        ? `Given local heat (${temp}°C), pair hydrating foods like cucumber, watermelon, or leafy greens with lean protein. Drink water 15 minutes prior to eating.` 
        : `Eat a balanced protein and vegetable plate. Stop eating at the first gentle sensation of satisfaction, not fullness.`,
      icon: 'Utensils',
      completed: false
    },
    {
      id: 'sch-5',
      timeSlot: '01:30 PM',
      periodTag: 'Afternoon',
      title: 'The Midday Rest (15-20 Min Power Nap)',
      islamicRule: 'Observing the midday rest period (Qaylulah) between noon and mid-afternoon to renew strength for the day.',
      scientificAdvantage: 'Human circadian physiology features a natural biphasic dip in alertness around 1:00-2:30 PM. A brief 15-20 minute power nap clears sleep-inducing adenosine from brain receptors without entering deep delta sleep, eliminating grogginess and lowering cardiac stress.',
      userGuidance: `Rest in a dim, cool room for 15-20 minutes. Set an alarm so you do not sleep past 25 minutes.`,
      icon: 'Moon',
      completed: false
    },
    {
      id: 'sch-6',
      timeSlot: asrTime,
      periodTag: 'Afternoon',
      title: 'Afternoon Mobility, Spinal Traction & Rehydration',
      islamicRule: 'Mid-afternoon physical and mental reset; structured physical movements with deliberate calm and spinal alignment.',
      scientificAdvantage: 'Body core temperature and muscle flexibility peak in the late afternoon, making it the safest window for physical conditioning. Deliberate bowing and stretching relieves lumbar compressive loads from prolonged sitting.',
      userGuidance: `Hydrate with 500ml of water. For ${gender}, perform 10 minutes of gentle spinal twists and hamstring stretches to counter desk sitting.`,
      icon: 'Activity',
      completed: false
    },
    {
      id: 'sch-7',
      timeSlot: maghribTime,
      periodTag: 'Evening',
      title: 'Sunset Nourishment & Circadian Light Dining',
      islamicRule: 'Dining lightly at sunset; starting with simple hydrating foods; moderation in dinner to avoid sluggishness.',
      scientificAdvantage: 'Insulin sensitivity and gastric motility decline significantly after sunset. Eating heavy carbohydrates at night creates elevated overnight blood glucose and disrupts restorative slow-wave sleep architecture.',
      userGuidance: `Keep dinner light (e.g. vegetable soup, grilled protein, or a light stew). Avoid heavy fried foods or copious sugar after dark.`,
      icon: 'Sunset',
      completed: false
    },
    {
      id: 'sch-8',
      timeSlot: ishaTime,
      periodTag: 'Evening & Night',
      title: 'Night Reset, Oral Hygiene & Digital Curfew',
      islamicRule: 'Retiring early shortly after the night routine; utilizing the Miswak or thorough oral cleansing before resting.',
      scientificAdvantage: 'Oral pathogen clearance before bed inhibits Streptococcus mutans and prevents bacterial endotoxins from entering the bloodstream during low salivary flow at night. Discontinuing artificial screens allows uninhibited pineal melatonin secretion.',
      userGuidance: `Brush thoroughly (or use Miswak). Turn off blue screens at least 45 minutes before sleep. Total daily hydration reached: ~${dailyHydrationTarget}L.`,
      icon: 'Sparkles',
      completed: false
    },
    {
      id: 'sch-9',
      timeSlot: '10:15 PM',
      periodTag: 'Night',
      title: 'Restorative Sleep in Right-Side Posture',
      islamicRule: 'Sleeping in the right lateral decubitus posture with spine aligned; avoiding sleeping on the stomach.',
      scientificAdvantage: 'The right lateral posture prevents the heart from resting upon the left lung, reduces cardiac pre-load pressure, and facilitates gastric emptying into the duodenum. Recent neuroscientific studies demonstrate that lateral sleeping increases glymphatic waste clearance (clearing beta-amyloid from brain tissues) by up to 25%.',
      userGuidance: `Recline on your right side with an ergonomic pillow supporting your neck. Maintain calm, regular nasal breathing.`,
      icon: 'Moon',
      completed: false
    }
  ];
}

function getRecommendedSuperfoods(weather, ageGroup) {
  const isHot = weather.temperature >= 30;
  const isCold = weather.temperature <= 15;

  let selected = [...SUPERFOODS_DATABASE];

  if (isHot) {
    selected.sort((a, b) => (a.id === 'food-06' || a.id === 'food-01' ? -1 : 1));
  } else if (isCold) {
    selected.sort((a, b) => (a.id === 'food-02' || a.id === 'food-04' || a.id === 'food-05' ? -1 : 1));
  }

  return selected.slice(0, 4);
}

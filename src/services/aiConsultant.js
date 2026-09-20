// AI Bio-Scholar Consultant: Islamic Tradition × Environmental Physiology

export async function askBioScholar({ query, profile, weather, apiKey = '' }) {
  // If user provides a Gemini API key, use direct live LLM synthesis
  if (apiKey && apiKey.trim().length > 10) {
    try {
      const response = await queryGeminiApi({ query, profile, weather, apiKey });
      if (response) return response;
    } catch (e) {
      console.warn('Gemini API call failed, falling back to local bio-scholar engine:', e);
    }
  }

  // Built-in Intelligent Bio-Scholar Synthesis Engine
  await new Promise(resolve => setTimeout(resolve, 800)); // natural conversational delay
  return synthesizeConsultation({ query, profile, weather });
}

function synthesizeConsultation({ query, profile, weather }) {
  const q = query.toLowerCase();
  const age = profile.age || 28;
  const temp = weather.temperature;
  const climateType = weather.climateType;

  // Question Category Matchers
  if (q.includes('fast') || q.includes('roza') || q.includes('sawm') || q.includes('hunger') || q.includes('intermittent')) {
    return {
      title: 'Fasting (Sawm) & Metabolic Autophagy Protocol',
      sunnahPillar: {
        title: 'Prophetic Practice & Guidelines',
        text: 'The Prophet (ﷺ) encouraged voluntary fasting on Mondays and Thursdays, as well as the White Days (13th, 14th, 15th of the lunar month). In severe heat, he instructed breaking the fast with moist dates and cool water, and making Suhoor a blessing (Barakah) with delayed timing right before Fajr (Sahih al-Bukhari 1923 & 1954).',
        hadith: 'Jami` at-Tirmidhi 747 & Sahih al-Bukhari 1923'
      },
      sciencePillar: {
        title: 'Biomedical & Physiological Mechanism',
        text: `At age ${age}, fasting for 14-16 hours triggers cellular autophagy via AMPK activation and mTOR downregulation. This sweeps out damaged mitochondria and misfolded proteins. ${temp >= 33 ? `In your current ambient temperature (${temp}°C), renal water conservation is paramount: during Suhoor, consume complex carbohydrates (oats/barley) paired with high-potassium dates to maintain cellular osmolarity and prevent hypovolemia.` : 'It also improves insulin sensitivity by up to 30% and stimulates brain-derived neurotrophic factor (BDNF).'}`
      },
      actionSteps: [
        'Suhoor: 3-5 dates, 2 glasses of water consumed seated in 3 sips, whole oats/barley, and a pinch of mineral salt.',
        temp >= 33 ? 'Avoid midday outdoor exertion; take a 20-min cool Qaylulah nap.' : 'Break fast with moist dates and water first before eating a solid meal.',
        'Apply the 1/3 rule at Iftar: 1/3 food, 1/3 liquid, 1/3 empty for comfortable gastric motility.'
      ]
    };
  }

  if (q.includes('sleep') || q.includes('tired') || q.includes('insomnia') || q.includes('wake') || q.includes('rest') || q.includes('bed')) {
    return {
      title: 'Circadian Sleep Optimization & The Sunnah Architecture',
      sunnahPillar: {
        title: 'Prophetic Sleep Habits',
        text: 'The Prophet (ﷺ) retired early shortly after Isha prayer, performed wudhu before bed, slept on his right side with his right hand under his cheek, and woke at dawn for Fajr (Sahih al-Bukhari 247 & 568). He also practiced the Qaylulah (a 15-20 min midday nap).',
        hadith: 'Sahih al-Bukhari 247 & Al-Tabarani'
      },
      sciencePillar: {
        title: 'Neurobiology & Glymphatic Clearance',
        text: `For a ${age}-year-old, sleeping in the right lateral decubitus position facilitates the glymphatic system — which flushes neurotoxic waste (including beta-amyloid) through astrocytic water channels (AQP4) 25% more efficiently than prone/supine positions. It also prevents the cardiac apex from pressing against the left chest wall and facilitates gastric drainage into the duodenum.`
      },
      actionSteps: [
        'Cease blue screens 45 minutes after Isha; perform mindful wudhu.',
        'Position your body on the right side; keep spine neutral with an ergonomic cervical pillow.',
        'Honor the midday Qaylulah (15-20 minutes) around Dhuhr to clear morning adenosine build-up.'
      ]
    };
  }

  if (q.includes('water') || q.includes('drink') || q.includes('hydration') || q.includes('thirst') || q.includes('heat') || q.includes('dehydrat')) {
    return {
      title: 'Thermoregulatory Hydration & Vagus Nerve Protection',
      sunnahPillar: {
        title: 'The Sunnah of Conscious Hydration',
        text: 'The Prophet (ﷺ) forbade drinking while standing and drank in three separate sips/breaths, praising moderation and avoiding rapid gulping (Sahih Muslim 2024). During extreme heat, he advised resting and delaying activities until cooler hours (Sahih al-Bukhari 536).',
        hadith: 'Sahih Muslim 2024 & Sunan Abi Dawud 3727'
      },
      sciencePillar: {
        title: 'Renal Hemodynamics & Osmolar Balance',
        text: `At current local temperature (${temp}°C), your body loses water and electrolytes through insensible perspiration. Drinking while standing triggers an abrupt gravitational fluid drop that stretches gastric mechanoreceptors and causes transient vagal stimulation. Drinking seated in 3 pauses allows gradual absorption, keeping plasma osmolarity stable and preventing hyponatremia.`
      },
      actionSteps: [
        'Sit down before every drink; pause for 5 seconds between 3 deliberate sips.',
        temp >= 30 ? 'Do not drink ice-cold water in heat, as it shocks splanchnic circulation and delays digestion. Drink room-temperature or lightly cool water.' : 'Drink warm water with raw honey in the morning to stimulate gut microcirculation.',
        'Target 2.5 to 3.5 liters per day based on activity and temperature.'
      ]
    };
  }

  if (q.includes('food') || q.includes('eat') || q.includes('diet') || q.includes('weight') || q.includes('fat') || q.includes('digest') || q.includes('stomach') || q.includes('acidity') || q.includes('gerd')) {
    return {
      title: 'Gastric Proportionality (1/3 Rule) & Gut Microbiome',
      sunnahPillar: {
        title: 'The Prophetic Standard of Moderation',
        text: 'The Prophet (ﷺ) declared: "The son of Adam fills no vessel worse than his stomach. A few mouthfuls are enough to keep his back straight; if he must, then one third for food, one third for drink, and one third for breath" (Tirmidhi 2380). He also paired warm foods with cooling foods (such as dates with cucumber).',
        hadith: 'Jami` at-Tirmidhi 2380 & Sahih al-Bukhari 5440'
      },
      sciencePillar: {
        title: 'Gastrointestinal Pressure & Satiety Hormones',
        text: `Intragastric volume directly regulates the lower esophageal sphincter (LES). Filling past 2/3 capacity spikes mechanical wall tension, causing acid reflux (GERD) and delayed gastric emptying. Leaving 1/3 empty allows antral peristalsis to churn food effectively and gives leptin and GLP-1 hormones time (15-20 min) to communicate satiety to the arcuate nucleus in the hypothalamus.`
      },
      actionSteps: [
        'Serve meals on smaller plates and chew slowly for 20 minutes before deciding on seconds.',
        'Stop eating at the first comfortable sensation of satisfaction, never till fullness.',
        'Integrate Sunnah superfoods: Extra virgin olive oil for polyphenols, dates for fiber, and cucumber for hydration.'
      ]
    };
  }

  if (q.includes('joint') || q.includes('back') || q.includes('knees') || q.includes('posture') || q.includes('walk') || q.includes('exercise') || q.includes('desk') || q.includes('sitting')) {
    return {
      title: 'Prophetic Kinematics, Salah Biomechanics & Joint Longevity',
      sunnahPillar: {
        title: 'Movement in Sunnah',
        text: 'The Prophet (ﷺ) walked with vigor and purpose (Harwalah), leaning forward as if descending a slope (Tirmidhi 3638). In prayer, he leveled his back flat during Ruku and gave every joint time to settle into place with tranquility (Tuma\'ninah).',
        hadith: 'Shamail al-Tirmidhi 3638 & Sahih al-Bukhari 828'
      },
      sciencePillar: {
        title: 'Spinal Decompression & Baroreceptor Conditioning',
        text: `For an individual of age ${age}, sedentary work compresses the L4-S1 lumbar discs. Ruku provides isometric spinal traction, lengthening the hamstrings and engaging erector spinae muscles. Sujud elevates cranial blood flow and stimulates carotid baroreceptors, enhancing autonomic vascular tone. The brisk walking posture engages posterior chain gluteal muscles and promotes synovial fluid circulation in knee cartilage.`
      },
      actionSteps: [
        'Ensure Ruku has a horizontal, flat spine; hold for at least 5 deep breaths without rushing.',
        'Break desk sitting every 50 minutes with 2 minutes of brisk pacing or stretching.',
        'Include 30 minutes of intentional, upright brisk walking (Harwalah) daily.'
      ]
    };
  }

  if (q.includes('stress') || q.includes('anxiety') || q.includes('peace') || q.includes('depression') || q.includes('mental') || q.includes('overwhelm') || q.includes('mind')) {
    return {
      title: 'Neurocardiology of Dhikr, Salah & Emotional Resilience',
      sunnahPillar: {
        title: 'Spiritual Tranquility in Quran & Sunnah',
        text: 'Allah says: "Verily, in the remembrance of Allah do hearts find rest" (13:28). The Prophet (ﷺ) would say to Bilal at prayer time: "Call the prayer, Bilal, so that we may find comfort and relief in it" (Abu Dawud 4985).',
        hadith: 'Surah Ar-Ra\'d 13:28 & Sunan Abi Dawud 4985'
      },
      sciencePillar: {
        title: 'Vagal Tone & Amygdala Regulation',
        text: `Rhythmic recitation and Dhikr engage diaphragmatic respiratory sinus arrhythmia, activating the vagus nerve (myelinated parasympathetic pathway). Functional MRI studies reveal that contemplative Islamic mindfulness downregulates basolateral amygdala hyperreactivity and lowers serum cortisol while boosting Heart Rate Variability (HRV) and prefrontal cognitive control.`
      },
      actionSteps: [
        'Treat your 5 daily prayers not as chores, but as neurological recharge stations away from digital screens.',
        'Practice 5-10 minutes of slow nasal breathing with morning and evening Adhkar.',
        'Try warm Talbina (barley porridge with milk and honey) — rich in tryptophan, the biochemical precursor to serotonin.'
      ]
    };
  }

  // General Synthesis Default
  return {
    title: `Harmonizing Your Routine (${profile.age} Years Old • ${weather.temperature}°C Climate)`,
    sunnahPillar: {
      title: 'The Prophetic Principle of Mizan (Balance)',
      text: 'The Prophet (ﷺ) said: "Your body has a right over you, your Lord has a right over you, and your family has a right over you; so give everyone their rightful due" (Sahih al-Bukhari 1968). He maintained balance between spiritual devotion, restorative rest, wholesome nutrition, and physical vitality.',
      hadith: 'Sahih al-Bukhari 1968'
    },
    sciencePillar: {
      title: 'Circadian Biology & Environmental Adaptation',
      text: `In your current environment (${weather.conditionText}, ${temp}°C, AQI ${weather.aqi}), aligning your biology with natural light-dark cycles and prayer timings creates optimal autonomic homeostasis. At age ${age}, preserving mitochondrial function through the 1/3 nutrition rule, regular wudhu hydrotherapy, and structured right-side sleep prevents chronic subclinical inflammation.`
    },
    actionSteps: [
      `Hydrate deliberately: Drink seated in 3 sips, targeting 2.5-3L considering local ${temp}°C temperature.`,
      'Embrace the 1/3 stomach rule at every meal to avoid sluggishness and metabolic stress.',
      'Protect your sleep: Wind down after Isha and sleep on your right side for peak brain glymphatic cleansing.'
    ]
  };
}

async function queryGeminiApi({ query, profile, weather, apiKey }) {
  const prompt = `You are Al-Mizan, an expert Islamic Scholar and Integrative Medical Doctor/Biologist.
User Profile: Age ${profile.age}, Goals: ${profile.goals?.join(', ') || 'Overall Health'}.
Current Environment: ${weather.temperature}°C, ${weather.conditionText}, Humidity: ${weather.humidity}%, UV: ${weather.uvIndex}, AQI: ${weather.aqi}.
User Question: "${query}".

Answer structured strictly in JSON format:
{
  "title": "Concise Protocol Title",
  "sunnahPillar": {
    "title": "Prophetic Tradition & Sunnah Rules",
    "text": "Detailed authentic Islamic perspective with Hadith/Quranic context",
    "hadith": "Exact Hadith citation (e.g. Sahih al-Bukhari 1234)"
  },
  "sciencePillar": {
    "title": "Scientific & Medical Justification",
    "text": "Detailed medical, biochemical, or circadian explanation explaining WHY this benefits the human body at their specific age and current climate"
  },
  "actionSteps": [
    "Practical step 1",
    "Practical step 2",
    "Practical step 3"
  ]
}`;

  const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  });

  if (!res.ok) throw new Error('Gemini API request failed');
  const data = await res.json();
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  return JSON.parse(rawText);
}

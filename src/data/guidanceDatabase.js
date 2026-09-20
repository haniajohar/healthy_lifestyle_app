// Comprehensive Repository: Authentic Islamic Guidance paired with Medical & Scientific Justifications

export const GUIDANCE_DATABASE = [
  // --- HYDRATION & CLIMATE ADAPTATION ---
  {
    id: 'hyd-01',
    category: 'Hydration & Thermal Balance',
    title: 'The Three-Breath Sitting Hydration Protocol',
    subtitle: 'Preventing sudden vagal stimulation and gastric shock',
    hadith: 'The Prophet (ﷺ) forbade drinking while standing up, and he used to drink in three breaths (pauses), breathing outside the vessel.',
    source: 'Sahih Muslim 2024 & Sahih al-Bukhari 5631',
    arabicQuote: 'نَهَى عَنِ الشُّرْبِ قَائِمًا .. وَكَانَ يَتَنَفَّسُ فِي الإِنَاءِ ثَلاَثًا',
    scientificMechanism: 'Drinking rapidly while standing causes fluids to plummet directly into the lower stomach via gravity, exerting mechanical impact against the gastroesophageal junction and potentially triggering vagal shock or transient reflux. Sipping in three pauses in a seated posture activates parasympathetic tone, allows the esophagus and cardiac sphincter to relax sequentially, and optimizes renal glomerular filtration rate without overwhelming osmolarity.',
    clinicalBenefits: [
      'Prevents sudden gastroesophageal reflux and cardiac sphincter spasms',
      'Allows cellular osmosis to absorb fluids smoothly without sudden electrolyte dilution',
      'Stimulates calm parasympathetic digestion instead of sympathetic shock'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid', 'temperate'],
    actionProtocol: 'Always sit down before drinking. Take 3 deliberate sips, pause for 5 seconds between each, and avoid gulping cold water in heat.',
    icon: 'Droplets'
  },
  {
    id: 'hyd-02',
    category: 'Hydration & Thermal Balance',
    title: 'Extreme Heat & Solar Dehydration Defense',
    subtitle: 'Cellular electrolyte retention and thermoregulation',
    hadith: 'The Messenger of Allah (ﷺ) said: "When the heat becomes severe, delay the prayer until it gets cooler, for the severity of heat is from the raging of the Hellfire."',
    source: 'Sahih al-Bukhari 536',
    arabicQuote: 'إِذَا اشْتَدَّ الْحَرُّ فَأَبْرِدُوا بِالصَّلاَةِ فَإِنَّ شِدَّةَ الْحَرِّ مِنْ فَيْحِ جَهَنَّمَ',
    scientificMechanism: 'Under ambient temperatures exceeding 35°C (95°F), the body shifts heavily to evaporative cooling. Excessive direct midday sun exposure leads to heat exhaustion, hyperthermia, and cutaneous vasodilation which strains cardiac output. Postponing peak outdoor exertion until temperatures moderate aligns with modern industrial hygiene and chronobiology to avert exertional heatstroke.',
    clinicalBenefits: [
      'Mitigates exertional heat illness, hyperpyrexia, and solar stroke',
      'Protects renal function from acute rhabdomyolysis and myoglobinuria',
      'Conserves essential cellular potassium and magnesium stores'
    ],
    ageSuitability: ['Seniors', 'Mature Adults', 'Teens'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat'],
    actionProtocol: 'Avoid direct midday sun between 11:30 AM and 3:30 PM. Drink water infused with a pinch of mineral salt or eat 2 dates for sodium-potassium balance.',
    icon: 'Sun'
  },
  {
    id: 'hyd-03',
    category: 'Hydration & Thermal Balance',
    title: 'Warming Hydration in Freezing Climates',
    subtitle: 'Preventing hypothermic diuresis and visceral constriction',
    hadith: 'The Prophet (ﷺ) favored drinking warm honey water on an empty stomach.',
    source: 'Zad al-Maad (Ibn al-Qayyim) / Sahih al-Bukhari',
    arabicQuote: 'شُرْبُ العَسَلِ عَلَى الرِّيقِ بِالمَاءِ الفَاتِرِ',
    scientificMechanism: 'In cold environments, peripheral vasoconstriction shifts blood to the core, causing "cold-induced diuresis" which dehydrates individuals without thirst sensation. Consuming warm fluids infused with unprocessed honey provides thermal equilibrium, prevents bronchospasm from dry cold air, and delivers bioavailable fructose and oligosaccharides for sustained brown adipose thermogenesis.',
    clinicalBenefits: [
      'Counteracts insensible respiratory water loss in dry winter air',
      'Stimulates gut mucosal microcirculation and digestive peristalsis',
      'Provides natural prebiotic oligosaccharides to fortify winter immunity'
    ],
    ageSuitability: ['Seniors', 'Mature Adults', 'Young Adults'],
    climateTriggers: ['freezing-cold', 'cool-chilly'],
    actionProtocol: 'Drink warm water with 1 teaspoon of raw honey and a squeeze of lemon every morning upon waking in winter.',
    icon: 'ThermometerSnowflake'
  },

  // --- NUTRITIONAL DISCIPLINE & THE 1/3 RULE ---
  {
    id: 'nut-01',
    category: 'Nutritional Discipline',
    title: 'The Golden 1/3 Gastric Proportionality Rule',
    subtitle: 'Hormonal satiety signaling and prevention of metabolic endotoxemia',
    hadith: 'The son of Adam does not fill any vessel worse than his stomach. It is sufficient for him to eat a few mouthfuls to keep his back straight. But if he must, then one third for his food, one third for his drink, and one third for his breath.',
    source: 'Jami` at-Tirmidhi 2380 (Graded Sahih)',
    arabicQuote: 'مَا مَلأَ آدَمِيٌّ وِعَاءً شَرًّا مِنْ بَطْنٍ .. فَثُلُثٌ لِطَعَامِهِ وَثُلُثٌ لِشَرَابِهِ وَثُلُثٌ لِنَفَسِهِ',
    scientificMechanism: 'The human stomach has an resting volume of ~75ml, capable of expanding to 1-2 liters. When filled to capacity, intragastric pressure rises exponentially, overwhelming the lower esophageal sphincter (LES) and precipitating GERD. Furthermore, leptin and peptide YY satiety hormones take 15-20 minutes to signal the hypothalamus. Leaving 1/3 empty allows continuous gastric churning (antral motility), avoids splanchnic blood pooling (postprandial somnolence), and diminishes reactive oxygen species (ROS) from mitochondrial overload.',
    clinicalBenefits: [
      'Prevents gastroesophageal reflux disease (GERD) and hiatal hernia strain',
      'Dampens postprandial glucose surges and hyperinsulinemic crashes',
      'Preserves cognitive alertness by avoiding massive splanchnic blood shunting'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid', 'temperate', 'freezing-cold', 'cool-chilly'],
    actionProtocol: 'Plate your meal, then visually remove or leave 25-30% on the plate. Stop eating at the first gentle sensation of satisfaction, not fullness.',
    icon: 'Utensils'
  },
  {
    id: 'nut-02',
    category: 'Nutritional Discipline',
    title: 'Synergistic Cooling Foods in Warm Weather',
    subtitle: 'Thermal neutralization and cellular rehydration',
    hadith: 'The Messenger of Allah (ﷺ) used to eat cucumber with fresh ripe dates, saying: "The heat of the one neutralizes the coldness of the other, and the coldness of this neutralizes the heat of that."',
    source: 'Sahih al-Bukhari 5440 & Sahih Muslim 2043',
    arabicQuote: 'كَانَ يَأْكُلُ الْقِثَّاءَ بِالرُّطَبِ فَيَقُولُ: نَكْسِرُ حَرَّ هَذَا بِبَرْدِ هَذَا',
    scientificMechanism: 'This classic combination exemplifies nutritional synergy. Ripe dates (Phoenix dactylifera) are calorie-dense, high in potassium, magnesium, and polyphenols, but feature a hypertonic osmotic index. Cucumbers (Cucumis sativus) are 96% water, rich in silica, caffeic acid, and citrulline. Consuming them together creates an isotonic matrix that accelerates cellular hydration, balances glycemic index, and buffers gastric acidity.',
    clinicalBenefits: [
      'Creates optimal osmolar electrolyte balance for maximum cellular uptake',
      'Citrulline promotes endothelial vasodilation and heat dissipation',
      'Provides sustained mental energy without blood sugar spikes'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid'],
    actionProtocol: 'During hot afternoons or iftar/suhoor, pair 2-3 dates with sliced fresh cucumber or watermelon.',
    icon: 'Apple'
  },

  // --- CIRCADIAN SLEEP & QAYLULAH ---
  {
    id: 'slp-01',
    category: 'Circadian Sleep & Recovery',
    title: 'Al-Idtija\': Right-Side Lateral Sleep Posture',
    subtitle: 'Cardiopulmonary hemodynamics and glymphatic brain clearance',
    hadith: 'When you go to bed, perform ablution as for prayer, then lie down on your right side and say: "O Allah, I have submitted myself to You..."',
    source: 'Sahih al-Bukhari 247 & Sahih Muslim 2710',
    arabicQuote: 'إِذَا أَتَيْتَ مَضْجَعَكَ فَتَوَضَّأْ وُضُوءَكَ لِلصَّلاَةِ ثُمَّ اضْطَجِعْ عَلَى شِقِّكَ الأَيْمَنِ',
    scientificMechanism: 'Sleeping in the right lateral decubitus position yields profound physiological benefits: (1) It prevents the anatomical mass of the heart from resting upon the left lung and lower left atrium, reducing cardiac pre-load strain; (2) The stomach curvature hangs naturally downward, facilitating chyme transition through the pyloric sphincter into the duodenum and preventing acid regurgitation; (3) Neuroimaging studies (Nedergaard et al.) demonstrate that lateral sleep enhances glymphatic astrocyte filtration of beta-amyloid and tau proteins by up to 25% compared to prone/supine postures.',
    clinicalBenefits: [
      'Reduces nocturnal cardiac workload and arrhythmia risk',
      'Accelerates gastric emptying into the duodenum, eliminating acid reflux',
      'Maximizes glymphatic brain neuro-clearing during slow-wave sleep'
    ],
    ageSuitability: ['Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid', 'temperate', 'freezing-cold', 'cool-chilly'],
    actionProtocol: 'Begin sleep reclining on your right side with right hand gently under cheek. Keep spine in neutral alignment with an ergonomic pillow.',
    icon: 'Moon'
  },
  {
    id: 'slp-02',
    category: 'Circadian Sleep & Recovery',
    title: 'The Qaylulah (Midday Restorative Nap)',
    subtitle: 'Adenosine resetting and cardiovascular stress attenuation',
    hadith: 'The Prophet (ﷺ) said: "Take a midday nap (Qaylulah), for indeed the devils do not nap."',
    source: 'Al-Mu\'jam al-Awsat of Al-Tabarani (Graded Hasan)',
    arabicQuote: 'قِيلُوا فَإِنَّ الشَّيَاطِينَ لاَ تَقِيلُ',
    scientificMechanism: 'Between 1:00 PM and 3:30 PM, the human biological circadian pacemaker exhibits an innate biphasic drop in alertness, independent of food intake. A 15 to 25-minute "power nap" (Qaylulah) clears basal forebrain adenosine accumulations, prevents sleep inertia (by avoiding deep delta stage 3/4), lowers systolic blood pressure, and restores prefrontal executive focus.',
    clinicalBenefits: [
      'NASA and Harvard studies show a 20-min nap boosts alertness by 54% and performance by 34%',
      'Lowers cardiovascular mortality by 37% in regular midday nappers',
      'Resets cortisol and sympathetic nervous overdrive during demanding workdays'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid', 'temperate'],
    actionProtocol: 'Rest in a dim, cool room for 15-25 minutes between Dhuhr prayer and mid-afternoon. Set an alarm to prevent sleeping past 30 minutes.',
    icon: 'Clock'
  },
  {
    id: 'slp-03',
    category: 'Circadian Sleep & Recovery',
    title: 'Fajr Dawn Awakening & Early Melatonin Wind-Down',
    subtitle: 'Aligning with the Cortisol Awakening Response (CAR)',
    hadith: 'The Prophet (ﷺ) prayed: "O Allah, bless my Ummah in their early mornings (Bukur)." And he disliked sleeping before the night prayer (\'Isha) and talking after it.',
    source: 'Sunan Abi Dawud 2606 & Sahih al-Bukhari 568',
    arabicQuote: 'اللَّهُمَّ بَارِكْ لأُمَّتِي فِي بُكُورِهَا .. وَكَانَ يَكْرَهُ النَّوْمَ قَبْلَ الْعِشَاءِ وَالْحَدِيثَ بَعْدَهَا',
    scientificMechanism: 'Retinal photoreceptors (melanopsin-containing ipRGCs) are calibrated to detect blue-wavelength morning dawn light, which instantaneously triggers the Cortisol Awakening Response (CAR) — mobilizing glucose, sharpening cognitive vigilance, and resetting the master circadian clock (SCN). Conversely, retiring shortly after Isha avoids artificial blue light suppression of pineal melatonin, unlocking optimal human growth hormone (HGH) secretion during prime nocturnal hours (10 PM - 2 AM).',
    clinicalBenefits: [
      'Maximizes restorative Stage 3 Slow-Wave Sleep and neurogenesis',
      'Prevents metabolic syndrome associated with late-night eating and screen insomnia',
      'Synchronizes dopamine and mood regulation pathways with natural solar day'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid', 'temperate', 'freezing-cold', 'cool-chilly'],
    actionProtocol: 'Wind down within 60 minutes after Isha prayer. Rise at dawn for Fajr, step outside for 5 minutes of natural sky illumination.',
    icon: 'Sunrise'
  },

  // --- HYDROTHERAPY, ABLUTION & SINUS DEFENSE ---
  {
    id: 'wud-01',
    category: 'Hydrotherapy & Sinus Health',
    title: 'Istinshaq & Istinthar: Deep Nasal Hydrotherapy',
    subtitle: 'Clearance of airborne particulate matter (PM2.5) and pathogen defense',
    hadith: 'The Prophet (ﷺ) instructed: "When one of you performs ablution, let him put water into his nose and then blow it out." And he said to Laqit: "Snuff up water deeply, unless you are fasting."',
    source: 'Sahih al-Bukhari 162 & Sunan Abi Dawud 142',
    arabicQuote: 'إِذَا تَوَضَّأَ أَحَدُكُمْ فَلْيَجْعَلْ فِي أَنْفِهِ مَاءً ثُمَّ لِيَنْتَثِرْ .. وَبَالِغْ فِي الاِسْتِنْشَاقِ إِلاَّ أَنْ تَكُونَ صَائِمًا',
    scientificMechanism: 'The nasal cavity is the primary immunological filter against airborne pathogens, spores, allergens, and toxic microparticulate matter (PM2.5/PM10). Practicing Istinshaq (inhaling water into the nasal vestibule) and Istinthar (vigorous expulsion) 3 to 5 times daily replicates clinical nasal saline irrigation. It washes out stagnant mucosal biofilm, stimulates ciliary beat frequency (CBF), and stimulates paranasal nitric oxide (NO) production, which diffuses into the lungs to optimize arterial oxygenation.',
    clinicalBenefits: [
      'Reduces viral upper respiratory tract infections and allergic rhinitis by up to 60%',
      'Eliminates entrapped environmental pollutants and urban smog residue',
      'Stimulates nitric oxide synthesis in maxillary sinuses for enhanced lung oxygenation'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'cool-chilly', 'freezing-cold', 'temperate'],
    actionProtocol: 'During wudhu, gently sniff clean lukewarm water into both nostrils until you feel it reach the upper nasal bridge, then blow out gently.',
    icon: 'Wind'
  },
  {
    id: 'wud-02',
    category: 'Oral Microbiome & Longevity',
    title: 'Miswak: The Phytochemical Oral Microbiome Shield',
    subtitle: 'Broad-spectrum antibacterial, fluoride, and anti-plaque bio-defense',
    hadith: 'The Prophet (ﷺ) said: "Were it not that I would burden my nation, I would have ordered them to use the Miswak with every prayer."',
    source: 'Sahih al-Bukhari 887 & Sahih Muslim 252',
    arabicQuote: 'لَوْلاَ أَنْ أَشُقَّ عَلَى أُمَّتِي لأَمَرْتُهُمْ بِالسِّوَاكِ عِنْدَ كُلِّ صَلاَةٍ',
    scientificMechanism: 'The Miswak root (Salvadora persica) is a sophisticated natural dental tool confirmed by WHO and scientific pharmacological assays. It contains: (1) Natural bio-fluoride; (2) Silica particles for gentle plaque abrasion; (3) Salvadorine and trimethylamine with bactericidal properties against Streptococcus mutans and Porphyromonas gingivalis; (4) Tannins that astringe and tone gingival tissues; (5) Essential oils that stimulate salivary immunoglobulin A (IgA). Maintaining healthy gums prevents systemic bacteremia linked to cardiovascular plaques.',
    clinicalBenefits: [
      'Superior plaque removal and gingival pocket healing compared to standard nylon bristles',
      'Naturally alkaline pH remineralizes enamel and discourages cariogenic bacteria',
      'Protects against systemic endothelial inflammation originating from periodontitis'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid', 'temperate', 'freezing-cold', 'cool-chilly'],
    actionProtocol: 'Use a fresh Miswak stick or brush thoroughly before prayers, after waking, and before sleep. Trim bristles every 3 days to keep them active.',
    icon: 'Sparkles'
  },

  // --- PHYSICAL VITALITY & BIOMECHANICS ---
  {
    id: 'phy-01',
    category: 'Biomechanics & Vitality',
    title: 'Kinematics of Salah: Spinal Decompression & Cerebral Perfusion',
    subtitle: 'Musculoskeletal alignment and baroreceptor hemodynamic conditioning',
    hadith: 'The Prophet (ﷺ) used to level his back during Ruku (bowing) so evenly that if water were poured onto it, it would settle, and when he prostrated (Sujud), he placed his nose and forehead firmly on the ground.',
    source: 'Sunan Ibn Majah 872 & Sahih al-Bukhari 828',
    arabicQuote: 'كَانَ إِذَا رَكَعَ لَو صُبَّ الْمَاءُ عَلَى ظَهْرِهِ لاَسْتَقَرَّ .. وَإِذَا سَجَدَ أَمْكَنَ جَبْهَتَهُ وَأَنْفَهُ مِنَ الأَرْضِ',
    scientificMechanism: 'The physical postures of Salah provide structured biomechanical calibration throughout the day: (1) Ruku (90° axial flexion) dynamically stretches the hamstrings, engages lumbar erector spinae, and relieves lower back intervertebral disc compressive loads; (2) Sujud (prostration) places the heart superior to the brain, inducing transient gravitational cerebral perfusion, stimulating carotid sinus baroreceptors, and improving cerebral microvascular elasticity; (3) Jalsa (kneeling) trains talocrural and subtalar ankle plantarflexion and pelvic floor endurance.',
    clinicalBenefits: [
      'Decompresses lumbar disc spaces and prevents sedentary anterior pelvic tilt',
      'Increases cerebral perfusion and stimulates baroreceptor blood pressure regulation',
      'Promotes venous blood return from lower extremities, preventing venous stasis'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid', 'temperate', 'freezing-cold', 'cool-chilly'],
    actionProtocol: 'Perform Ruku with a flat spine, holding still for at least 5 deep breaths (Tuma\'ninah). Ensure calm, deliberate transitions without rushing.',
    icon: 'Activity'
  },
  {
    id: 'phy-02',
    category: 'Biomechanics & Vitality',
    title: 'Harwalah: Brisk Intentional Walking Posture',
    subtitle: 'Mitochondrial biogenesis and functional core kinetic chain engagement',
    hadith: 'Ali (رضي الله عنه) described the Prophet (ﷺ): "When he walked, he would lean forward as if he were descending a slope, walking with strength and purpose."',
    source: 'Jami` at-Tirmidhi 3638 (Shamail al-Tirmidhi)',
    arabicQuote: 'إِذَا مَشَى تَقَلَّعَ كَأَنَّمَا يَنْحَطُّ مِنْ صَبَبٍ',
    scientificMechanism: 'Walking with an intentional forward center-of-gravity (forward lean from the ankles, active push-off through the first metatarsophalangeal joint) engages posterior chain muscles (gluteals, hamstrings, gastrocnemius) while reducing ground-reaction shock on knee patellar cartilage. Brisk walking (Zone 2 cardio) maximizes lipid oxidation, increases mitochondrial density, and lowers all-cause mortality.',
    clinicalBenefits: [
      'Optimizes Zone 2 fat oxidation and insulin sensitivity without joint impact',
      'Strengthens spinal stabilizing muscles and improves thoracic mobility',
      'Stimulates brain-derived neurotrophic factor (BDNF) for sharper cognitive focus'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid', 'temperate', 'freezing-cold', 'cool-chilly'],
    actionProtocol: 'Commit to 30-45 minutes of brisk, intentional walking daily — ideally after Fajr or around Asr when ambient UV radiation is moderate.',
    icon: 'Footprints'
  },

  // --- INTERMITTENT FASTING & AUTOPHAGY ---
  {
    id: 'fst-01',
    category: 'Intermittent Fasting & Autophagy',
    title: 'The Sunnah of Bi-Weekly Intermittent Fasting (Sawm)',
    subtitle: 'mTOR inhibition, macroautophagy, and beta-cell regeneration',
    hadith: 'The Prophet (ﷺ) was asked about fasting on Mondays and Thursdays, and he replied: "Those are two days in which deeds are presented before the Lord of the worlds, and I love that my deeds be presented while I am fasting."',
    source: 'Sunan an-Nasa\'i 2358 & Jami` at-Tirmidhi 747',
    arabicQuote: 'ذَانِكَ يَوْمَانِ تُعْرَضُ فِيهِمَا الأَعْمَالُ عَلَى رَبِّ الْعَالَمِينَ فَأُحِبُّ أَنْ يُعْرَضَ عَمَلِي وَأَنَا صَائِمٌ',
    scientificMechanism: 'A 14 to 16-hour dry or water fast twice weekly (Monday/Thursday protocol) perfectly mirrors clinical intermittent fasting regimes. After 12 hours of fasting: (1) Liver glycogen depletes, triggering metabolic switching to fatty acid ketone bodies (beta-hydroxybutyrate); (2) Nutrient sensor mTOR downregulates while AMPK activates, unleashing macroautophagy — the cellular recycling process discovered by Yoshinori Ohsumi (Nobel Prize 2016) that clears misfolded proteins, damaged mitochondria, and intracellular pathogens; (3) Systemic inflammation markers (hs-CRP, TNF-alpha, IL-6) plunge.',
    clinicalBenefits: [
      'Triggers cellular autophagy, clearing senescent cells and accumulated aggregates',
      'Sensitizes insulin receptors and reverses early insulin resistance',
      'Protects cardiovascular endothelium and lowers resting baseline blood pressure'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults'],
    climateTriggers: ['temperate', 'cool-chilly', 'warm-dry'],
    actionProtocol: 'Adopt the Sunnah fast on Mondays and Thursdays. Eat a light, complex-carb Suhoor with dates and plenty of water, and break fast with dates and water.',
    icon: 'ShieldCheck'
  },

  // --- MENTAL DISCIPLINE & NERVOUS SYSTEM ---
  {
    id: 'men-01',
    category: 'Mental Peace & Vagal Regulation',
    title: 'Mindful Contemplation & Rhythmic Calming',
    subtitle: 'Downregulating the amygdala and boosting heart rate variability (HRV)',
    hadith: 'Islamic principle of consistent spiritual mindfulness and rhythmic calm to center the heart and mind.',
    source: 'Islamic Mind-Body Wellness Tradition',
    arabicQuote: '',
    scientificMechanism: 'Rhythmic, contemplative breathing accompanied by mindful repetition stimulates the myelinated vagal nerve pathway. Neuroimaging shows regular contemplative practice decreases grey matter volume in the hyperactive basolateral amygdala (fear and stress center) while increasing cortical thickness in the prefrontal cortex, significantly improving Heart Rate Variability (HRV).',
    clinicalBenefits: [
      'Attenuates sympathetic fight-or-flight drive and lowers circulating cortisol',
      'Significantly improves Heart Rate Variability (HRV) — a gold standard longevity biomarker',
      'Cultivates psychological resilience against chronic burnout and anxiety'
    ],
    ageSuitability: ['Teens', 'Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid', 'temperate', 'freezing-cold', 'cool-chilly'],
    actionProtocol: 'Spend 10 minutes post-dawn and in the afternoon in quiet meditative remembrance with eyes closed and slow nasal breathing.',
    icon: 'Heart'
  },
  {
    id: 'men-02',
    category: 'Mental Peace & Vagal Regulation',
    title: 'Tahajjud: Pre-Dawn Emotional & Neurological Rebirth',
    subtitle: 'Theta-wave brain states and neuroendocrine harmony',
    hadith: 'The Prophet (ﷺ) said: "Hold fast to the night prayer (Qiyam al-Layl), for it was the way of the righteous before you, a means of drawing near to your Lord, an expiation for evil deeds, and a shield against physical illness."',
    source: 'Jami` at-Tirmidhi 3549 (Graded Hasan)',
    arabicQuote: 'عَلَيْكُمْ بِقِيَامِ اللَّيْلِ فَإِنَّهُ دَأْبُ الصَّالِحِينَ قَبْلَكُمْ .. وَمَطْرَدَةٌ لِلدَّاءِ عَنِ الْجَسَدِ',
    scientificMechanism: 'Rising in the final third of the night coincides with minimal sensory environmental noise. The brain operates in relaxed theta-wave (4-8 Hz) states, ideal for neuroplasticity, memory restructuring, and emotional processing. Combining gentle physical flexion with meditative recitation stimulates release of endogenous endorphins and serotonin, setting a tranquil baseline before diurnal cortisol surges.',
    clinicalBenefits: [
      'Alleviates chronic depression and emotional dysregulation',
      'Lowers resting sympathetic vascular resistance',
      'Enhances mental fortitude, willpower, and morning cognitive drive'
    ],
    ageSuitability: ['Young Adults', 'Mature Adults', 'Seniors'],
    climateTriggers: ['extreme-dry-heat', 'extreme-humid-heat', 'warm-dry', 'warm-humid', 'temperate', 'freezing-cold', 'cool-chilly'],
    actionProtocol: 'Set your alarm 25 minutes prior to Fajr. Perform wudhu, offer 2 to 4 quiet rak\'ahs of Tahajjud, and engage in heartfelt personal Dua.',
    icon: 'Sparkle'
  }
];

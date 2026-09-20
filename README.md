# Al-Mizan (الميزان)
### Climate & Age-Aware Daily Schedule Engine: Islamic Lifestyle Rules × Scientific Physiology

**Al-Mizan** is a schedule-first wellness application designed to help people maintain a healthy, disciplined daily routine. Users input their **Age**, **Gender**, and **Area/Location**. Behind the scenes, the application retrieves real-time environmental diagnostics (temperature, humidity, UV radiation, air quality, solar/prayer trajectory) and generates a **Complete Morning-to-Night Schedule** governed by **authentic Islamic lifestyle rules** and backed by **peer-reviewed scientific and medical justifications** (without scripture verses/Ayat).

---

## 🌟 Core Features

### 1. Tailored User Input
- **Gender**: Tailors hydration baselines (e.g., 3.5L+ for men in heat, 2.8L+ for women), metabolic requirements, and physical conditioning.
- **Age**: Customizes recommendations across life stages (Teens, Young Adults, Mature Adults, Seniors).
- **Area / Location**: Automatically detected via browser GPS or searched globally (e.g., Cairo, Dubai, London, Karachi, Mecca, New York, etc.).

### 2. Behind-the-Scenes Climate & Solar Intelligence
- **Live Environmental Diagnostics**: Fetches real-time temperature, "feels like" temperature, relative humidity, wind speed, UV index, and Air Quality (AQI) via Open-Meteo API.
- **Automatic Climate Alerts**: Triggers thermal stress protocols for extreme heat (>35°C), cold weather warnings (<8°C), high UV alerts, and air quality advisories.
- **Astronomical Solar & Prayer Synchronizer**: Dynamically calculates Fajr, Sunrise, Dhuhr, Asr, Maghrib, and Isha times to anchor daily habits to natural circadian solar rhythms.

### 3. Complete Morning-to-Night Schedule (Hour-by-Hour)
A structured daily roadmap from dawn to bedtime:
- **05:00 AM — Dawn Awakening, Wudhu Hydrotherapy & First Hydration**:
  - *Islamic Rule*: Early rising at dawn; sitting down for hydration in 3 deliberate pauses; nasal irrigation (*Istinshaq*).
  - *Scientific Advantage*: Dawn photons activate the Cortisol Awakening Response (CAR); seated hydration prevents vagus nerve shock; nasal hydrotherapy flushes nocturnal pathogens and microparticulates.
- **06:15 AM — Morning Light Exposure & Purposeful Walk**:
  - *Islamic Rule*: Commencing the day early (*Bukur*); purposeful, brisk walking posture (*Harwalah*).
  - *Scientific Advantage*: Suppresses residual melatonin, resets the suprachiasmatic nucleus (SCN), promotes mitochondrial biogenesis, and activates posterior chain stabilizers.
- **08:30 AM — Balanced Sustained Fuel & Deep Work Block**:
  - *Islamic Rule*: Wholesome natural nutrition (dates, whole grains, extra virgin olive oil, raw honey); avoiding excess.
  - *Scientific Advantage*: Beta-glucans and monounsaturated fatty acids stabilize glycemic curves, preventing reactive hypoglycemia and brain fog.
- **12:30 PM — Midday Reset & The 1/3 Gastric Rule Lunch**:
  - *Islamic Rule*: Dividing stomach capacity strictly into 1/3 solid food, 1/3 liquid, and 1/3 empty space.
  - *Scientific Advantage*: Prevents intragastric overdistension and lower esophageal sphincter strain (GERD); allows leptin and GLP-1 hormones time to signal satiety to the hypothalamus.
- **01:30 PM — Midday Rest (15-20 Min Power Nap / Qaylulah)**:
  - *Islamic Rule*: Observing the midday rest period between noon and mid-afternoon.
  - *Scientific Advantage*: Counteracts the biological biphasic circadian dip, clears adenosine accumulations without sleep inertia, and reduces cardiac stress.
- **04:15 PM — Afternoon Mobility, Spinal Traction & Rehydration**:
  - *Islamic Rule*: Mid-afternoon physical reset with deliberate spinal alignment and tranquility.
  - *Scientific Advantage*: Late afternoon aligns with peak body core temperature and muscle flexibility; deliberate bowing stretches hamstrings and decompresses lumbar discs.
- **06:30 PM — Sunset Nourishment & Circadian Light Dining**:
  - *Islamic Rule*: Dining lightly at sunset; beginning with hydrating foods; avoiding heavy night eating.
  - *Scientific Advantage*: Gastric motility and insulin sensitivity drop after dark; light meals prevent nocturnal hyperglycemia and sleep fragmentation.
- **08:00 PM — Night Reset, Oral Hygiene & Digital Curfew**:
  - *Islamic Rule*: Retiring early shortly after the night routine; utilizing the Miswak or thorough oral cleansing.
  - *Scientific Advantage*: Pre-sleep oral pathogen reduction shields against systemic bacteremia; turning off blue screens unblocks pineal melatonin synthesis.
- **10:15 PM — Restorative Sleep in Right-Side Posture**:
  - *Islamic Rule*: Sleeping in the right lateral decubitus posture (*Al-Idtija'*); avoiding prone/stomach sleeping.
  - *Scientific Advantage*: Reduces cardiac pre-load pressure, assists duodenal gastric clearance, and maximizes brain glymphatic filtration of beta-amyloid/tau proteins by ~25%.

### 4. Interactive Tools
- **Interactive Checkboxes**: Track completion of daily schedule items with a live progress bar.
- **Daily Discipline Tracker**: Score daily Sunnah discipline habits out of 100 with streak tracking.
- **Wholesome Superfoods Guide**: Catalog of sacred functional foods (Dates, Honey, Olive Oil, Black Seed, Talbina, Cucumber/Watermelon) categorized by biochemical profile and climate synergy.
- **AI Bio-Scholar Consultant**: Interactive natural language advisor answering custom health, fasting, and lifestyle questions.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript/JSX, Vite 8
- **Styling**: Tailwind CSS (CDN-configured theme with custom emerald/gold palettes), Glassmorphism UI
- **Icons**: Lucide React
- **APIs**:
  - [Open-Meteo API](https://open-meteo.com/) (Live real-time weather, temperature, humidity, UV index, air quality)
  - [OpenStreetMap Nominatim](https://nominatim.openstreetmap.org/) (Global geocoding and reverse geocoding)
  - Built-in Astronomical Solar Engine (Latitude/Longitude solar declination and prayer times)

---

## 📁 Project Structure

```
al-mizan-app/
├── index.html                   # HTML template with Tailwind theme and Google Fonts
├── package.json                 # Dependencies and scripts
├── .gitignore                   # Git ignore rules
├── run.bat                      # Instant Windows desktop launcher
├── README.md                    # Project documentation
├── dist/                        # Production build output
└── src/
    ├── main.jsx                 # Application entry point
    ├── index.css                # Custom glassmorphic CSS, arabesque ambient styling
    ├── App.jsx                  # Main shell coordinating tabs and profile state
    ├── data/
    │   ├── guidanceDatabase.js  # Authenticated Islamic rules paired with medical science
    │   └── superfoodsDatabase.js# Nutritional pharmacopeia & biochemical profiles
    ├── services/
    │   ├── weatherService.js    # Open-Meteo API & OpenStreetMap geocoding
    │   ├── prayerService.js     # Astronomical solar coordinates & prayer calculation
    │   ├── recommendationEngine.js # Synthesis engine (Age × Gender × Climate × Sunnah)
    │   └── aiConsultant.js      # Natural language Bio-Scholar advisor
    └── components/
        ├── Navbar.jsx           # Top header with profile chips and navigation tabs
        ├── ScheduleView.jsx     # Complete Morning-to-Night Schedule component
        ├── ClimateHeader.jsx    # Environmental diagnostics and solar progress bar
        ├── GuidanceCard.jsx     # Dual-pillar card (Islamic Rule + Science Justification)
        ├── HabitTracker.jsx     # Daily discipline scoring & streak counter
        ├── SuperfoodsGuide.jsx  # Superfoods catalog with climate filters
        ├── ProfileModal.jsx     # Age, Gender, and Location setup modal
        └── AiConsultantModal.jsx# Interactive Bio-Scholar consultation modal
```

---

## 🚀 Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18+ or v20+)
- npm (installed with Node)

### Installation & Run

1. Clone or navigate to the project directory:
   ```bash
   cd C:\Users\ALH\.gemini\antigravity\scratch\al-mizan-app
   ```

2. Install dependencies (if setting up fresh on another machine):
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser at:
   ```
   http://localhost:5173
   ```

### ⚡ One-Click Windows Launch
Double-click `run.bat` inside the project folder to automatically start the server and launch the app in your default browser.

---

## 📜 Medical & Educational Disclaimer

Al-Mizan is designed for lifestyle discipline, habit development, and circadian wellness education. It synthesizes established Islamic traditions and peer-reviewed biomedical literature. It is not intended as a substitute for professional clinical medical advice, diagnosis, or treatment.

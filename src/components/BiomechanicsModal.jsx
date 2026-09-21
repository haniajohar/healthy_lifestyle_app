import React, { useState } from 'react';
import { 
  X, 
  Activity, 
  Moon, 
  Heart, 
  Footprints, 
  Sparkles, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight 
} from 'lucide-react';

export default function BiomechanicsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState('sleep');

  const mechanicsData = {
    sleep: {
      title: 'Right-Side Sleeping Alignment (Al-Idtija\')',
      icon: Moon,
      color: 'emerald',
      rule: 'Lie on the right side with right hand beneath the cheek; avoid sleeping prone (on the stomach).',
      source: 'Prophetic Bedtime Architecture',
      organsInvolved: ['Heart (Myocardium)', 'Stomach & Duodenum', 'Glymphatic Brain Astrocytes', 'Lungs'],
      clinicalPoints: [
        'Anatomical Unloading: In the right lateral position, the muscular mass of the heart does not compress the left lung or inferior vena cava, maintaining optimal venous return.',
        'Gastric Transition: The stomach curvature naturally hangs downward to the right, allowing gravity to facilitate chyme passage through the pyloric sphincter into the duodenum without acid regurgitation.',
        'Glymphatic Waste Drainage: Neuroscience studies (Nedergaard et al.) demonstrate that lateral sleep enhances astrocytic CSF-ISF fluid exchange by ~25% compared to supine or prone postures, clearing neurotoxic beta-amyloid and tau proteins.'
      ],
      practicalAdvice: 'Use an ergonomic cervical pillow to keep the neck aligned with thoracic spine. Place a small pillow between knees to alleviate pelvic torque.'
    },
    ruku: {
      title: '90° Axial Bowing Kinematics (Ruku)',
      icon: Activity,
      color: 'cyan',
      rule: 'Spine completely flat like a level surface; hands bracing knees; elbows outward; slow deliberate stillness (Tuma\'ninah).',
      source: 'Salah Biomechanical Alignment',
      organsInvolved: ['Lumbar L4-S1 Discs', 'Biceps Femoris (Hamstrings)', 'Erector Spinae', 'Thoracic Mobility'],
      clinicalPoints: [
        'Intervertebral Decompression: 90-degree hip flexion with a flat spine creates axial traction on compressed lumbar disc spaces, reversing the disc dehydration caused by hours of sitting.',
        'Posterior Chain Lengthening: Stretches tight hamstrings and calf fascia, alleviating pelvic anterior tilt.',
        'Core Isometrics: Holding a flat horizontal back for 5 deep breaths strengthens the deep multifidus and transverse abdominis stabilizers.'
      ],
      practicalAdvice: 'Do not round the upper back. Imagine balancing a cup of water on your spine. Keep knees soft and push hips back.'
    },
    sujud: {
      title: 'Baroreceptor & Cerebral Perfusion (Sujud)',
      icon: Heart,
      color: 'amber',
      rule: 'Forehead and nose firmly contacting the ground; palms flat; elbows elevated; 7 bone points anchored.',
      source: 'Prophetic Prostration Biomechanics',
      organsInvolved: ['Carotid Baroreceptors', 'Cerebral Microvasculature', 'Lower Extremity Veins', 'Pelvic Floor'],
      clinicalPoints: [
        'Gravitational Cerebral Perfusion: Placing the head lower than the heart creates transient gravitational blood flow to the cerebral cortex and prefrontal lobe, stimulating microcapillary circulation.',
        'Autonomic Baroreceptor Training: Stimulates the carotid sinus receptors, refining the body\'s natural blood pressure regulation and autonomic vascular tone.',
        'Lower Extremity Venous Drainage: Elevation of the lower limbs helps pump pooled venous blood and lymphatic fluid back towards the central core.'
      ],
      practicalAdvice: 'Stay in prostration for at least 15-20 seconds without rushing. Focus on slow, diaphragmatic nasal breathing.'
    },
    harwalah: {
      title: 'Brisk Intentional Walking Posture (Harwalah)',
      icon: Footprints,
      color: 'teal',
      rule: 'Walking with vigorous purposeful pace, leaning slightly forward as if descending a slope, without arrogant strutting.',
      source: 'Prophetic Gait & Mobility',
      organsInvolved: ['Gluteus Medius & Maximus', 'Mitochondrial Density', 'Zone 2 Cardiovascular Reserve', 'Joint Cartilage'],
      clinicalPoints: [
        'Kinetic Efficiency: A slight forward lean from the ankles shifts the center of gravity forward, reducing patellar impact force on knee cartilage while maximizing gluteal drive.',
        'Zone 2 Metabolic Conditioning: A brisk 20-30 minute walk stimulates mitochondrial fatty acid oxidation without generating excessive systemic cortisol.',
        'BDNF Synthesis: Purposeful locomotion stimulates Brain-Derived Neurotrophic Factor (BDNF), enhancing neuroplasticity and memory retention.'
      ],
      practicalAdvice: 'Walk with purpose. Keep chin parallel to the ground, shoulders relaxed and down, swinging arms naturally.'
    }
  };

  const curr = mechanicsData[activeTab];
  const IconComp = curr.icon;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/80 backdrop-blur-md animate-fadeIn">
      <div className="glass-panel w-full max-w-2xl rounded-3xl border border-emerald-500/30 shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="p-5 sm:p-6 border-b border-white/10 bg-gradient-to-r from-emerald-950/60 via-slate-900 to-slate-950 flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400">
              <Activity className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold text-white flex items-center space-x-2">
                <span>Sunnah Biomechanics Inspector</span>
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                  Physiology
                </span>
              </h3>
              <p className="text-xs text-slate-400">
                Anatomical breakdown of postures in Prophetic lifestyle and daily routines.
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

        {/* Tab Buttons */}
        <div className="flex overflow-x-auto no-scrollbar p-3 gap-2 border-b border-white/10 bg-slate-900/50">
          <button
            onClick={() => setActiveTab('sleep')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
              activeTab === 'sleep' ? 'bg-emerald-600 text-white shadow-glow-emerald' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Moon className="w-3.5 h-3.5" />
            <span>Right-Side Sleep</span>
          </button>

          <button
            onClick={() => setActiveTab('ruku')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
              activeTab === 'ruku' ? 'bg-cyan-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Activity className="w-3.5 h-3.5" />
            <span>Ruku (Spine Bowing)</span>
          </button>

          <button
            onClick={() => setActiveTab('sujud')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
              activeTab === 'sujud' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Heart className="w-3.5 h-3.5" />
            <span>Sujud (Perfusion)</span>
          </button>

          <button
            onClick={() => setActiveTab('harwalah')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center space-x-1.5 whitespace-nowrap ${
              activeTab === 'harwalah' ? 'bg-teal-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            <Footprints className="w-3.5 h-3.5" />
            <span>Harwalah (Gait)</span>
          </button>
        </div>

        {/* Content Body */}
        <div className="p-5 sm:p-6 overflow-y-auto space-y-5 flex-1">
          
          {/* Posture Header */}
          <div className="flex items-start justify-between">
            <div>
              <h4 className="text-base sm:text-lg font-bold text-white">
                {curr.title}
              </h4>
              <p className="text-xs text-slate-400 mt-0.5">
                {curr.source}
              </p>
            </div>

            <div className="p-2 rounded-2xl bg-white/5 border border-white/10 text-emerald-400">
              <IconComp className="w-6 h-6" />
            </div>
          </div>

          {/* Established Rule */}
          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-emerald-500/30 text-xs text-emerald-200">
            <strong className="text-emerald-400 block mb-0.5 uppercase tracking-wider text-[10px]">
              Islamic Posture Principle:
            </strong>
            {curr.rule}
          </div>

          {/* Organs / Systems Involved */}
          <div className="space-y-1.5">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Anatomical Systems Engaged
            </span>
            <div className="flex flex-wrap gap-1.5">
              {curr.organsInvolved.map((org, i) => (
                <span key={i} className="text-[11px] px-2.5 py-1 rounded-lg bg-slate-900 border border-white/10 text-cyan-300 font-medium">
                  {org}
                </span>
              ))}
            </div>
          </div>

          {/* Clinical Breakdown */}
          <div className="space-y-2">
            <span className="text-[11px] font-semibold uppercase tracking-wider text-slate-400">
              Clinical & Biomechanical Evidence
            </span>
            <div className="space-y-2">
              {curr.clinicalPoints.map((pt, i) => (
                <div key={i} className="p-3 rounded-2xl bg-slate-900/60 border border-white/5 text-xs text-slate-200 leading-relaxed flex items-start space-x-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{pt}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Practical Execution Tip */}
          <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/30 text-xs">
            <strong className="text-amber-300 block mb-0.5 uppercase tracking-wider text-[10px]">
              How to execute correctly:
            </strong>
            <span className="text-slate-200 leading-relaxed">{curr.practicalAdvice}</span>
          </div>

        </div>

      </div>
    </div>
  );
}

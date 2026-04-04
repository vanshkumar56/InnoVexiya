import { useState } from "react";
import { Droplets, Wind, Heart, Flame, ToggleLeft, ToggleRight, ChevronRight, Phone } from "lucide-react";

const guides = [
  { id: "bleeding", icon: Droplets, label: "Bleeding", desc: "Stop severe blood loss and apply pressure dressings.", color: "text-error-glow" },
  { id: "choking", icon: Wind, label: "Choking", desc: "Heimlich maneuver and airway clearance protocols.", color: "text-warning-glow" },
  { id: "cpr", icon: Heart, label: "CPR", desc: "Rhythmic compressions and rescue breathing steps.", color: "text-success-glow" },
  { id: "burns", icon: Flame, label: "Burns", desc: "Treating thermal, chemical, and electrical skin damage.", color: "text-on-surface-variant" },
];

const cprSteps = [
  { step: "01", title: "CHECK SURROUNDINGS", desc: 'Ensure the area is safe for both you and the victim. Tap shoulders and shout "Are you okay?".' },
  { step: "02", title: "CALL EMERGENCY", desc: 'Point to a specific person and say "You, call emergency services and find an AED."' },
  { step: "03", title: "START COMPRESSIONS", desc: "Place hands in the center of the chest. Push hard and fast: 100-120 compressions per minute." },
];

const FirstAidScreen = () => {
  const [voiceGuide, setVoiceGuide] = useState(false);
  const [activeGuide, setActiveGuide] = useState<string | null>(null);

  return (
    <div className="px-4 pt-20 pb-24 max-w-lg mx-auto space-y-5">
      <div className="animate-float-up">
        <h1 className="font-display text-3xl font-bold text-foreground">
          FIRST AID <span className="text-gradient-primary">GUIDE</span>
        </h1>
        <p className="text-on-surface-variant text-sm font-body mt-2 leading-relaxed">
          Calm, precise, and immediate instructions for critical situations. Select an emergency type to begin.
        </p>
      </div>

      {/* Voice Guide Toggle */}
      <div className="glass-card p-4 flex items-center justify-between animate-float-up" style={{ animationDelay: "0.1s" }}>
        <div className="flex items-center gap-3">
          <span className="text-xs font-body font-bold tracking-wider uppercase text-on-surface-variant">Voice Guide</span>
          <span className="font-display font-bold text-sm text-foreground">{voiceGuide ? "ON" : "OFF"}</span>
        </div>
        <button onClick={() => setVoiceGuide(!voiceGuide)} className="text-primary">
          {voiceGuide ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8 text-on-surface-variant" />}
        </button>
      </div>

      {/* Guide Cards */}
      <div className="space-y-3">
        {guides.map((guide, i) => (
          <button
            key={guide.id}
            onClick={() => setActiveGuide(activeGuide === guide.id ? null : guide.id)}
            className={`w-full text-left glass-card p-5 animate-float-up transition-all ${
              activeGuide === guide.id ? "ring-1 ring-primary/30 glow-primary" : ""
            }`}
            style={{ animationDelay: `${0.15 + i * 0.05}s` }}
          >
            <div className="flex items-start justify-between">
              <div>
                <guide.icon className={`w-6 h-6 ${guide.color} mb-3`} />
                <h3 className="font-display font-bold text-lg text-foreground">{guide.label}</h3>
                <p className="text-sm text-on-surface-variant font-body mt-1">{guide.desc}</p>
              </div>
              {activeGuide === guide.id && (
                <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                  <Heart className="w-4 h-4 text-primary" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>

      {/* Active Protocol: CPR Steps */}
      {activeGuide === "cpr" && (
        <div className="space-y-4 animate-float-up">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-success-glow animate-glow-breathe" />
            <span className="text-[10px] font-body font-bold tracking-[0.2em] uppercase text-success-glow">
              Active Protocol: CPR (Adult)
            </span>
          </div>

          {cprSteps.map((step, i) => (
            <div key={step.step} className="flex gap-4" style={{ animationDelay: `${i * 0.1}s` }}>
              <span className="font-display text-4xl font-bold text-primary/30 shrink-0 w-12">{step.step}</span>
              <div className="flex-1">
                <h4 className="font-display font-bold text-lg text-foreground tracking-wide">{step.title}</h4>
                <p className="text-sm text-on-surface-variant font-body mt-1 leading-relaxed">{step.desc}</p>
                {step.step === "02" && (
                  <button className="mt-3 flex items-center gap-2 text-xs font-body font-bold text-error-glow tracking-wider uppercase">
                    <Phone className="w-3.5 h-3.5" />
                    ONE-TAP EMERGENCY DIAL
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FirstAidScreen;

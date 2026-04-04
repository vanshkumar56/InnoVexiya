import { useState } from "react";
import { ArrowRight, ArrowLeft, User, HeartPulse } from "lucide-react";
import { useUser } from "@/context/UserContext";

// Field component defined OUTSIDE to avoid re-mount on every render
function FormField({ label, value, onChange, placeholder, type = "text" }: {
  label: string; value: string; onChange: (v: string) => void; placeholder: string; type?: string;
}) {
  return (
    <div className="space-y-1.5">
      <label className="text-[11px] font-body font-semibold tracking-wider uppercase text-[hsl(220_10%_40%)]">{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl bg-[hsl(220_20%_96%)] text-[hsl(220_20%_15%)] font-body text-sm placeholder:text-[hsl(220_10%_60%)] focus:outline-none focus:ring-2 focus:ring-[hsl(160_84%_39%/0.4)] focus:bg-white transition-all"
      />
    </div>
  );
}

const OnboardingScreen = () => {
  const { completeOnboarding, profile } = useUser();
  const [step, setStep] = useState(1);
  const [name, setName] = useState(profile.name);
  const [age, setAge] = useState(profile.age);
  const [height, setHeight] = useState(profile.height);
  const [weight, setWeight] = useState(profile.weight);
  const [ecName, setEcName] = useState(profile.emergencyContact.name);
  const [ecNumber, setEcNumber] = useState(profile.emergencyContact.number);
  const [ecRelation, setEcRelation] = useState(profile.emergencyContact.relation);
  const [disease, setDisease] = useState(profile.disease);
  const [bloodGroup, setBloodGroup] = useState(profile.bloodGroup);

  const handleComplete = () => {
    completeOnboarding({
      name, age, height, weight,
      emergencyContact: { name: ecName, number: ecNumber, relation: ecRelation },
      disease, bloodGroup,
    });
  };

  const cardStyle = {
    background: "linear-gradient(135deg, rgba(255,255,255,0.85) 0%, rgba(255,255,255,0.65) 100%)",
    backdropFilter: "blur(20px) saturate(1.5)",
    WebkitBackdropFilter: "blur(20px) saturate(1.5)",
    border: "1px solid rgba(255,255,255,0.6)",
    boxShadow: "0 20px 60px hsl(160 84% 39% / 0.08), 0 4px 20px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.8)",
  };

  return (
    <div className="min-h-screen bg-[hsl(150_30%_97%)] flex items-center justify-center px-4 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute w-[400px] h-[400px] rounded-full opacity-15" style={{ background: "radial-gradient(circle, hsl(160 84% 39% / 0.3), transparent 70%)", top: "-8%", right: "-5%", animation: "float-bg 8s ease-in-out infinite" }} />
        <div className="absolute w-[300px] h-[300px] rounded-full opacity-10" style={{ background: "radial-gradient(circle, hsl(160 84% 50% / 0.25), transparent 70%)", bottom: "-5%", left: "-8%", animation: "float-bg 10s ease-in-out infinite reverse" }} />
      </div>
      <style>{`@keyframes float-bg { 0%, 100% { transform: translate(0,0) scale(1); } 50% { transform: translate(20px,-30px) scale(1.05); } }`}</style>

      <div className="w-full max-w-sm space-y-6 relative z-10">
        {/* Progress */}
        <div className="flex items-center gap-3">
          <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 1 ? "bg-[hsl(160_84%_39%)]" : "bg-[hsl(220_15%_88%)]"}`} />
          <div className={`h-1.5 flex-1 rounded-full transition-all duration-500 ${step >= 2 ? "bg-[hsl(160_84%_39%)]" : "bg-[hsl(220_15%_88%)]"}`} />
        </div>

        {step === 1 && (
          <div className="space-y-6 animate-float-up">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "hsl(160 84% 39% / 0.15)" }}>
                <User className="w-6 h-6" style={{ color: "hsl(160, 84%, 39%)" }} />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-[hsl(220_20%_15%)]">About You</h2>
                <p className="text-[hsl(220_10%_50%)] text-sm font-body">Tell us the basics</p>
              </div>
            </div>
            <div className="rounded-3xl p-6 space-y-4" style={cardStyle}>
              <FormField label="Full Name" value={name} onChange={setName} placeholder="Your name" />
              <FormField label="Age" value={age} onChange={setAge} placeholder="28" type="number" />
              <div className="grid grid-cols-2 gap-3">
                <FormField label="Height (cm)" value={height} onChange={setHeight} placeholder="175" type="number" />
                <FormField label="Weight (kg)" value={weight} onChange={setWeight} placeholder="70" type="number" />
              </div>
            </div>
            <button
              onClick={() => setStep(2)}
              disabled={!name}
              className="w-full py-4 rounded-2xl font-display font-bold tracking-wider text-sm text-white flex items-center justify-center gap-2 disabled:opacity-50 hover:scale-[1.02] active:scale-[0.98] transition-all"
              style={{ background: "linear-gradient(135deg, hsl(160 84% 39%), hsl(160 70% 32%))", boxShadow: "0 8px 24px hsl(160 84% 39% / 0.3)" }}
            >
              Next <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-float-up">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl flex items-center justify-center" style={{ background: "hsl(0 80% 55% / 0.12)" }}>
                <HeartPulse className="w-6 h-6" style={{ color: "hsl(0, 80%, 55%)" }} />
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold text-[hsl(220_20%_15%)]">Emergency Info</h2>
                <p className="text-[hsl(220_10%_50%)] text-sm font-body">Critical medical data</p>
              </div>
            </div>
            <div className="rounded-3xl p-6 space-y-4" style={cardStyle}>
              <FormField label="Emergency Contact Name" value={ecName} onChange={setEcName} placeholder="Contact name" />
              <FormField label="Contact Number" value={ecNumber} onChange={setEcNumber} placeholder="+1234567890" type="tel" />
              <FormField label="Relation" value={ecRelation} onChange={setEcRelation} placeholder="Wife, Parent, etc." />
              <FormField label="Disease / Condition" value={disease} onChange={setDisease} placeholder="Asthma, Diabetes, etc." />
              <div className="space-y-1.5">
                <label className="text-[11px] font-body font-semibold tracking-wider uppercase text-[hsl(220_10%_40%)]">Blood Group</label>
                <select
                  value={bloodGroup}
                  onChange={(e) => setBloodGroup(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-[hsl(220_20%_96%)] text-[hsl(220_20%_15%)] font-body text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(160_84%_39%/0.4)] transition-all"
                >
                  <option value="">Select blood group</option>
                  {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                    <option key={bg} value={bg}>{bg}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-4 rounded-2xl flex items-center justify-center gap-2 font-body font-medium text-sm text-[hsl(220_10%_40%)] hover:text-[hsl(220_20%_15%)] transition-colors"
                style={{ background: "rgba(255,255,255,0.6)", border: "1px solid rgba(0,0,0,0.06)" }}
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              <button
                onClick={handleComplete}
                disabled={!ecName || !ecNumber}
                className="flex-1 py-4 rounded-2xl font-display font-bold tracking-wider text-sm text-white flex items-center justify-center gap-2 disabled:opacity-50 hover:scale-[1.02] active:scale-[0.98] transition-all"
                style={{ background: "linear-gradient(135deg, hsl(160 84% 39%), hsl(160 70% 32%))", boxShadow: "0 8px 24px hsl(160 84% 39% / 0.3)" }}
              >
                Done <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OnboardingScreen;

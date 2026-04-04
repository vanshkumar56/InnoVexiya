import { useState, useRef } from "react";
import { Phone, MapPin, Navigation, Stethoscope, Signal } from "lucide-react";
import { useUser } from "@/context/UserContext";

const SOSScreen = () => {
  const { profile } = useUser();
  const [sosActive, setSosActive] = useState(false);
  const [countdown, setCountdown] = useState(3);
  const [counting, setCounting] = useState(false);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const callEmergencyContact = () => {
    const emergencyNumber = profile.emergencyContact.number;
    if (emergencyNumber) {
      console.log(`SOS ALERT: Calling ${profile.emergencyContact.name} (${emergencyNumber})`);
      window.open(`tel:${emergencyNumber}`);
    } else {
      console.log("SOS ALERT: No emergency contact set, calling 911");
      window.open("tel:911");
    }
  };

  const startSOS = () => {
    setCounting(true);
    setCountdown(3);
    let c = 3;
    countdownRef.current = setInterval(() => {
      c--;
      setCountdown(c);
      if (c <= 0) {
        clearInterval(countdownRef.current!);
        setCounting(false);
        setSosActive(true);
        // INSTANTLY call emergency contact — no delay after countdown
        callEmergencyContact();
      }
    }, 1000);
  };

  const cancelSOS = () => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    setCounting(false);
    setCountdown(3);
  };

  const deactivateSOS = () => {
    setSosActive(false);
    setCountdown(3);
  };

  return (
    <div className="px-4 pt-20 pb-24 max-w-lg mx-auto space-y-6">
      {/* Hero SOS */}
      <div className="text-center space-y-3 animate-float-up">
        <h1 className="font-display text-3xl font-bold tracking-tight">
          {sosActive ? (
            <span className="text-error-glow animate-heartbeat inline-block">SOS ALERT ACTIVE</span>
          ) : counting ? (
            <span className="text-warning-glow">ACTIVATING IN {countdown}...</span>
          ) : (
            <>URGENT <span className="text-gradient-primary">HELP?</span></>
          )}
        </h1>
        <p className="text-on-surface-variant text-sm font-body">
          {sosActive
            ? `Calling ${profile.emergencyContact.name || "emergency services"}. Stay calm.`
            : counting
            ? "Release to cancel"
            : "Hold the button for 3 seconds"}
        </p>
      </div>

      {/* SOS Button */}
      <div className="flex justify-center py-4 animate-float-up" style={{ animationDelay: "0.1s" }}>
        <div className="relative">
          {/* Pulse rings */}
          {sosActive && (
            <>
              <div className="absolute inset-[-20px] rounded-full bg-error-glow/20 animate-sos-ring" />
              <div className="absolute inset-[-20px] rounded-full bg-error-glow/15 animate-sos-ring" style={{ animationDelay: "0.5s" }} />
              <div className="absolute inset-[-20px] rounded-full bg-error-glow/10 animate-sos-ring" style={{ animationDelay: "1s" }} />
            </>
          )}
          {/* Rotating glow border when active */}
          {sosActive && (
            <div
              className="absolute inset-[-4px] rounded-full"
              style={{
                background: "conic-gradient(from 0deg, transparent, hsl(0 80% 55%), transparent, hsl(0 80% 55%), transparent)",
                animation: "sos-glow-rotate 2s linear infinite",
              }}
            />
          )}
          <button
            onMouseDown={() => !sosActive && startSOS()}
            onMouseUp={() => counting && cancelSOS()}
            onMouseLeave={() => counting && cancelSOS()}
            onTouchStart={() => !sosActive && startSOS()}
            onTouchEnd={() => counting && cancelSOS()}
            className={`relative w-44 h-44 rounded-full font-display font-bold text-2xl tracking-wider transition-all duration-500 select-none ${
              sosActive
                ? "bg-gradient-to-b from-error-glow to-[hsl(0,60%,30%)] animate-sos-pulse text-destructive-foreground"
                : counting
                ? "bg-gradient-to-b from-warning-glow to-[hsl(30,60%,35%)] scale-95 text-destructive-foreground"
                : "bg-gradient-to-b from-error-glow to-[hsl(0,60%,40%)] hover:scale-105 active:scale-95 text-destructive-foreground"
            }`}
            style={{
              boxShadow: sosActive
                ? "0 0 80px hsl(0 80% 55% / 0.6), 0 0 160px hsl(0 80% 55% / 0.3)"
                : counting
                ? "0 0 60px hsl(40 90% 50% / 0.4)"
                : "0 0 40px hsl(0 80% 55% / 0.3), 0 0 80px hsl(0 80% 55% / 0.1)",
            }}
          >
            <div className="flex flex-col items-center gap-1">
              <span className="text-3xl">{counting ? countdown : "SOS"}</span>
              <span className="text-xs tracking-[0.3em] opacity-80">
                {sosActive ? "ACTIVE" : counting ? "HOLD" : "EMERGENCY"}
              </span>
            </div>
          </button>
        </div>
      </div>

      {/* Cancel button when active */}
      {sosActive && (
        <div className="text-center animate-float-up">
          <button
            onClick={deactivateSOS}
            className="px-8 py-3 rounded-full text-sm font-medium font-body surface-elevated text-on-surface-variant hover:text-foreground hover:bg-error-glow/10 transition-all"
          >
            Cancel SOS Alert
          </button>
        </div>
      )}

      {/* Quick Actions */}
      <div className="space-y-3">
        <QuickCard
          icon={<Phone className="w-6 h-6 text-primary" />}
          title="Call Emergency"
          subtitle="Immediate emergency dispatch"
          badge="CRITICAL"
          badgeColor="bg-error-glow/20 text-error-glow"
          delay={0.2}
          onClick={() => window.open("tel:911")}
        />
        <QuickCard
          icon={<Stethoscope className="w-6 h-6 text-primary" />}
          title="Medical ID"
          subtitle={`${profile.bloodGroup || "Not set"} • ${profile.disease || "No conditions"}`}
          delay={0.3}
        />
        <QuickCard
          icon={<MapPin className="w-6 h-6 text-success-glow" />}
          title="Nearby Care"
          subtitle="Find hospitals near you"
          delay={0.4}
        />
      </div>

      {/* Location Card */}
      <LocationCard />
    </div>
  );
};

function LocationCard() {
  const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [loading, setLoading] = useState(false);

  const getLocation = () => {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
        setLoading(false);
      },
      () => setLoading(false)
    );
  };

  return (
    <div className="glass-card p-5 space-y-3 animate-float-up" style={{ animationDelay: "0.5s" }}>
      <div className="flex items-center gap-2 text-xs font-body tracking-[0.15em] uppercase text-primary font-semibold">
        <Navigation className="w-3.5 h-3.5" />
        Current Position
      </div>
      {location ? (
        <>
          <p className="font-display font-bold text-lg text-foreground">
            {location.lat.toFixed(4)}°N, {location.lng.toFixed(4)}°E
          </p>
          <div className="flex items-center gap-2 text-success-glow text-xs font-body">
            <Signal className="w-3.5 h-3.5" />
            <span className="font-medium">GPS CONNECTED</span>
          </div>
        </>
      ) : (
        <button onClick={getLocation} className="text-sm font-body text-primary font-medium hover:underline">
          {loading ? "Getting location..." : "Tap to get location"}
        </button>
      )}
    </div>
  );
}

function QuickCard({
  icon, title, subtitle, badge, badgeColor, delay = 0, onClick,
}: {
  icon: React.ReactNode; title: string; subtitle: string; badge?: string; badgeColor?: string; delay?: number; onClick?: () => void;
}) {
  return (
    <div
      onClick={onClick}
      className="glass-card p-5 flex items-center gap-4 animate-float-up cursor-pointer hover:scale-[1.02] active:scale-[0.98] transition-transform"
      style={{ animationDelay: `${delay}s` }}
    >
      <div className="shrink-0 w-12 h-12 rounded-xl bg-[hsl(var(--surface-container-high))] flex items-center justify-center">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-display font-bold text-foreground">{title}</h3>
          {badge && (
            <span className={`text-[10px] font-bold tracking-wider px-2.5 py-0.5 rounded-full ${badgeColor}`}>
              {badge}
            </span>
          )}
        </div>
        <p className="text-sm text-on-surface-variant font-body mt-0.5">{subtitle}</p>
      </div>
    </div>
  );
}

export default SOSScreen;

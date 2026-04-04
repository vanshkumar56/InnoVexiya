import { AlertTriangle, UserCircle, FileText, MapPin, Bell } from "lucide-react";

interface BottomNavProps {
  active: string;
  onNavigate: (screen: string) => void;
}

const tabs = [
  { id: "sos", icon: AlertTriangle, label: "SOS" },
  { id: "profile", icon: UserCircle, label: "Profile" },
  { id: "documents", icon: FileText, label: "Docs" },
  { id: "hospitals", icon: MapPin, label: "Nearby" },
  { id: "reminders", icon: Bell, label: "Remind" },
];

const BottomNav = ({ active, onNavigate }: BottomNavProps) => {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 glass-card-strong rounded-none rounded-t-3xl px-2 pb-[env(safe-area-inset-bottom)]">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto">
        {tabs.map((tab) => {
          const isActive = active === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => onNavigate(tab.id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-2xl transition-all duration-300 ${
                isActive
                  ? "text-primary scale-110"
                  : "text-on-surface-variant hover:text-foreground"
              }`}
            >
              <div className={`relative ${isActive ? "glow-primary rounded-full" : ""}`}>
                <tab.icon className="w-5 h-5" strokeWidth={isActive ? 2.5 : 1.5} />
              </div>
              <span className="text-[9px] font-medium tracking-wider uppercase font-body">
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;

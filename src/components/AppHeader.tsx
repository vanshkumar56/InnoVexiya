import { Menu } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import logo from "@/assets/health-sphere-logo.png";
import { useUser } from "@/context/UserContext";

interface AppHeaderProps {
  onMenuOpen: () => void;
}

const AppHeader = ({ onMenuOpen }: AppHeaderProps) => {
  const { profile } = useUser();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass-card-strong rounded-none px-4 py-3">
      <div className="flex items-center justify-between max-w-lg mx-auto">
        <div className="flex items-center gap-2">
          <button onClick={onMenuOpen} className="p-1.5 rounded-xl hover:bg-accent/50 transition-colors">
            <Menu className="w-5 h-5 text-on-surface-variant" />
          </button>
          <img src={logo} alt="Health Sphere" width={28} height={28} className="drop-shadow-sm" />
          <span className="font-display font-bold text-sm tracking-[0.2em] uppercase text-primary">
            Health Sphere
          </span>
        </div>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center overflow-hidden">
            {profile.avatar ? (
              <img src={profile.avatar} alt="Avatar" className="w-full h-full object-cover" />
            ) : (
              <span className="text-xs font-bold font-display text-primary">
                {(profile.name?.[0] || profile.email?.[0] || "?").toUpperCase()}
              </span>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default AppHeader;

import { X, User, Phone, MapPin, FileText, Bell, MessageCircle } from "lucide-react";

interface SidebarProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (screen: string) => void;
}

const menuItems = [
  { id: "profile", icon: User, label: "Medical Profile" },
  { id: "sos", icon: Phone, label: "Emergency SOS" },
  { id: "hospitals", icon: MapPin, label: "Hospitals" },
  { id: "documents", icon: FileText, label: "Documents" },
  { id: "reminders", icon: Bell, label: "Reminders" },
];

const Sidebar = ({ open, onClose, onNavigate }: SidebarProps) => {
  if (!open) return null;

  return (
    <>
      <div className="fixed inset-0 bg-background/60 backdrop-blur-sm z-[60]" onClick={onClose} />
      <aside className="fixed left-0 top-0 bottom-0 w-72 z-[70] bg-[hsl(var(--surface-container-low))] p-6 flex flex-col"
        style={{ animation: "slideInLeft 0.3s ease-out" }}>
        <style>{`@keyframes slideInLeft { from { transform: translateX(-100%); } to { transform: translateX(0); } }`}</style>
        <div className="flex items-center justify-between mb-8">
          <span className="font-display font-bold text-lg tracking-wider text-primary">Menu</span>
          <button onClick={onClose} className="p-2 rounded-xl hover:bg-accent/50 transition-colors">
            <X className="w-5 h-5 text-on-surface-variant" />
          </button>
        </div>
        <div className="flex flex-col gap-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => { onNavigate(item.id); onClose(); }}
              className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-on-surface-variant hover:text-foreground hover:bg-accent/50 transition-all text-left"
            >
              <item.icon className="w-5 h-5" />
              <span className="font-body text-sm font-medium">{item.label}</span>
            </button>
          ))}
        </div>
        <div className="mt-auto pt-6">
          <button className="w-full flex items-center gap-3 px-4 py-3.5 rounded-xl btn-gradient-primary">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">AI Assistant</span>
          </button>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;

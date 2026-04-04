import { useState, useRef } from "react";
import { Droplets, Wind, AlertTriangle, Phone, Pill, Clock, Pencil, Check, X, Camera, LogOut } from "lucide-react";
import { useUser } from "@/context/UserContext";

const ProfileScreen = () => {
  const { profile, updateProfile, logout } = useUser();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({ ...profile });
  const avatarRef = useRef<HTMLInputElement>(null);

  const handleSave = () => {
    updateProfile({
      ...form,
      emergencyContact: { name: form.emergencyContact.name, number: form.emergencyContact.number, relation: form.emergencyContact.relation },
    });
    setEditing(false);
  };

  const handleAvatarChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setForm((f) => ({ ...f, avatar: dataUrl }));
      if (!editing) updateProfile({ avatar: dataUrl });
    };
    reader.readAsDataURL(file);
  };

  const Field = ({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) => (
    <div className="space-y-1">
      <label className="text-[10px] font-body font-bold tracking-wider uppercase text-on-surface-variant">{label}</label>
      {editing ? (
        <input
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="w-full px-3 py-2 rounded-lg bg-[hsl(var(--surface-container-high))] text-foreground font-body text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
        />
      ) : (
        <p className="font-display font-bold text-foreground">{value || "—"}</p>
      )}
    </div>
  );

  return (
    <div className="px-4 pt-20 pb-24 max-w-lg mx-auto space-y-5">
      {/* Header with avatar */}
      <div className="flex items-center gap-4 animate-float-up">
        <div className="relative">
          <input ref={avatarRef} type="file" accept="image/*" className="hidden" onChange={handleAvatarChange} />
          <button onClick={() => avatarRef.current?.click()} className="relative group">
            {(form.avatar || profile.avatar) ? (
              <img
                src={form.avatar || profile.avatar}
                alt="Avatar"
                className="w-20 h-20 rounded-full object-cover ring-2 ring-primary/30"
              />
            ) : (
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary/30 to-primary/10 flex items-center justify-center ring-2 ring-primary/30">
                <span className="font-display font-bold text-2xl text-primary">
                  {(profile.name?.[0] || profile.email?.[0] || "?").toUpperCase()}
                </span>
              </div>
            )}
            <div className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-primary flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
              <Camera className="w-3.5 h-3.5 text-primary-foreground" />
            </div>
          </button>
        </div>
        <div className="flex-1">
          <h1 className="font-display text-2xl font-bold text-foreground">{profile.name || "Your Name"}</h1>
          <p className="text-on-surface-variant text-sm font-body">
            {profile.email} • Age: {profile.age || "—"}
          </p>
        </div>
        <button
          onClick={() => editing ? handleSave() : setEditing(true)}
          className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center hover:bg-primary/30 transition-colors"
        >
          {editing ? <Check className="w-5 h-5 text-primary" /> : <Pencil className="w-5 h-5 text-primary" />}
        </button>
      </div>

      {/* Blood Type */}
      <div className="glass-card p-5 space-y-4 animate-float-up" style={{ animationDelay: "0.1s" }}>
        <div className="flex items-center justify-between">
          <Droplets className="w-7 h-7 text-primary" />
          <span className="text-[10px] font-bold tracking-wider px-3 py-1 rounded-full bg-error-glow/20 text-error-glow">Blood group</span>
        </div>
        {editing ? (
          <div className="space-y-1">
            <label className="text-sm text-on-surface-variant font-body">Blood Type</label>
            <select
              value={form.bloodGroup}
              onChange={(e) => setForm((f) => ({ ...f, bloodGroup: e.target.value }))}
              className="w-full px-3 py-2 rounded-lg bg-[hsl(var(--surface-container-high))] text-foreground font-body text-sm focus:outline-none focus:ring-1 focus:ring-primary/50"
            >
              <option value="">Select</option>
              {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map((bg) => (
                <option key={bg} value={bg}>{bg}</option>
              ))}
            </select>
          </div>
        ) : (
          <div>
            <p className="text-sm text-on-surface-variant font-body">Blood Type</p>
            <p className="font-display text-4xl font-bold text-foreground mt-1">{profile.bloodGroup || "—"}</p>
          </div>
        )}
      </div>

      {/* Condition */}
      <div className="glass-card p-5 animate-float-up" style={{ animationDelay: "0.15s" }}>
        <div className="flex items-center justify-between mb-3">
          <Wind className="w-6 h-6 text-primary" />
          {profile.disease && (
            <span className="text-[10px] font-bold tracking-wider px-3 py-1 rounded-full bg-primary/20 text-primary">ACTIVE</span>
          )}
        </div>
        <Field label="Condition" value={form.disease} onChange={(v) => setForm((f) => ({ ...f, disease: v }))} />
      </div>

      {/* Physical Info */}
      <div className="flex gap-3 animate-float-up" style={{ animationDelay: "0.2s" }}>
        <div className="flex-1 glass-card p-4">
          <Field label="Height (cm)" value={form.height} onChange={(v) => setForm((f) => ({ ...f, height: v }))} />
        </div>
        <div className="flex-1 glass-card p-4">
          <Field label="Weight (kg)" value={form.weight} onChange={(v) => setForm((f) => ({ ...f, weight: v }))} />
        </div>
      </div>

      {/* Emergency Contact */}
      <div className="animate-float-up" style={{ animationDelay: "0.25s" }}>
        <h2 className="font-display text-xl font-bold text-foreground mb-3">Emergency Contact</h2>
        <div className="glass-card p-5 space-y-3">
          <Field label="Name" value={form.emergencyContact.name} onChange={(v) => setForm((f) => ({ ...f, emergencyContact: { ...f.emergencyContact, name: v } }))} />
          <Field label="Number" value={form.emergencyContact.number} onChange={(v) => setForm((f) => ({ ...f, emergencyContact: { ...f.emergencyContact, number: v } }))} />
          <Field label="Relation" value={form.emergencyContact.relation} onChange={(v) => setForm((f) => ({ ...f, emergencyContact: { ...f.emergencyContact, relation: v } }))} />
          {!editing && profile.emergencyContact.number && (
            <button
              onClick={() => window.open(`tel:${profile.emergencyContact.number}`)}
              className="w-full py-3 rounded-xl btn-gradient-primary flex items-center justify-center gap-2 font-display font-bold text-sm mt-2"
            >
              <Phone className="w-4 h-4" /> Call {profile.emergencyContact.name}
            </button>
          )}
        </div>
      </div>

      {/* Logout */}
      <button
        onClick={logout}
        className="w-full py-3.5 rounded-xl surface-elevated flex items-center justify-center gap-2 font-body text-sm text-error-glow hover:bg-error-glow/10 transition-colors animate-float-up"
        style={{ animationDelay: "0.3s" }}
      >
        <LogOut className="w-4 h-4" /> Log Out
      </button>
    </div>
  );
};

export default ProfileScreen;

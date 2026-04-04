import { useState, useEffect } from "react";
import { Bell, Plus, Trash2, Clock, X } from "lucide-react";

interface Reminder {
  id: string;
  title: string;
  time: string;
  repeat: string;
  active: boolean;
}

const RemindersScreen = () => {
  const [reminders, setReminders] = useState<Reminder[]>(() => {
    const saved = localStorage.getItem("hs_reminders");
    return saved ? JSON.parse(saved) : [];
  });
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ title: "", time: "", repeat: "daily" });

  const save = (updated: Reminder[]) => {
    setReminders(updated);
    localStorage.setItem("hs_reminders", JSON.stringify(updated));
  };

  // Check reminders every minute
  useEffect(() => {
    const check = () => {
      const now = new Date();
      const hhmm = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
      reminders.forEach((r) => {
        if (r.active && r.time === hhmm && Notification.permission === "granted") {
          new Notification("Health Sphere Reminder", { body: r.title, icon: "/favicon.ico" });
        }
      });
    };
    const interval = setInterval(check, 60000);
    return () => clearInterval(interval);
  }, [reminders]);

  const requestPermission = async () => {
    if ("Notification" in window && Notification.permission !== "granted") {
      await Notification.requestPermission();
    }
  };

  const addReminder = () => {
    if (!form.title || !form.time) return;
    requestPermission();
    save([...reminders, { id: crypto.randomUUID(), ...form, active: true }]);
    setForm({ title: "", time: "", repeat: "daily" });
    setShowForm(false);
  };

  const toggle = (id: string) => save(reminders.map((r) => r.id === id ? { ...r, active: !r.active } : r));
  const remove = (id: string) => save(reminders.filter((r) => r.id !== id));

  return (
    <div className="px-4 pt-20 pb-24 max-w-lg mx-auto space-y-5">
      <div className="flex items-center justify-between animate-float-up">
        <div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            REMINDERS
          </h1>
          <p className="text-on-surface-variant text-sm font-body mt-1">Never miss your medicine</p>
        </div>
        <button
          onClick={() => { setShowForm(!showForm); requestPermission(); }}
          className="w-12 h-12 rounded-2xl btn-gradient-primary flex items-center justify-center hover:scale-105 active:scale-95 transition-transform"
        >
          {showForm ? <X className="w-5 h-5" /> : <Plus className="w-5 h-5" />}
        </button>
      </div>

      {/* Add Form */}
      {showForm && (
        <div className="glass-card p-5 space-y-4 animate-float-up">
          <div className="space-y-1.5">
            <label className="text-xs font-body font-semibold tracking-wider uppercase text-on-surface-variant">Reminder Title</label>
            <input
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="Take Albuterol Inhaler"
              className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--surface-container-high))] text-foreground font-body text-sm placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-body font-semibold tracking-wider uppercase text-on-surface-variant">Time</label>
              <input
                type="time"
                value={form.time}
                onChange={(e) => setForm((f) => ({ ...f, time: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--surface-container-high))] text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <div className="space-y-1.5">
              <label className="text-xs font-body font-semibold tracking-wider uppercase text-on-surface-variant">Repeat</label>
              <select
                value={form.repeat}
                onChange={(e) => setForm((f) => ({ ...f, repeat: e.target.value }))}
                className="w-full px-4 py-3 rounded-xl bg-[hsl(var(--surface-container-high))] text-foreground font-body text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              >
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
                <option value="once">Once</option>
              </select>
            </div>
          </div>
          <button
            onClick={addReminder}
            disabled={!form.title || !form.time}
            className="w-full py-3 rounded-xl btn-gradient-primary font-display font-bold text-sm tracking-wider disabled:opacity-50 hover:scale-[1.02] active:scale-[0.98] transition-transform"
          >
            Add Reminder
          </button>
        </div>
      )}

      {/* Reminder List */}
      {reminders.length === 0 && (
        <div className="text-center py-12 animate-float-up">
          <Bell className="w-12 h-12 text-on-surface-variant/30 mx-auto mb-4" />
          <p className="text-on-surface-variant font-body text-sm">No reminders yet. Tap + to add one.</p>
        </div>
      )}

      <div className="space-y-3">
        {reminders.map((r, i) => (
          <div
            key={r.id}
            className={`glass-card p-4 flex items-center gap-4 animate-float-up transition-opacity ${!r.active ? "opacity-50" : ""}`}
            style={{ animationDelay: `${0.05 + i * 0.05}s` }}
          >
            <button
              onClick={() => toggle(r.id)}
              className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                r.active ? "bg-primary/20" : "bg-[hsl(var(--surface-container-high))]"
              }`}
            >
              <Bell className={`w-5 h-5 ${r.active ? "text-primary" : "text-on-surface-variant"}`} />
            </button>
            <div className="flex-1 min-w-0">
              <h3 className="font-display font-bold text-foreground text-sm truncate">{r.title}</h3>
              <div className="flex items-center gap-2 text-xs text-on-surface-variant font-body mt-0.5">
                <Clock className="w-3 h-3" />
                <span>{r.time}</span>
                <span className="capitalize">• {r.repeat}</span>
              </div>
            </div>
            <button onClick={() => remove(r.id)} className="p-2 rounded-lg hover:bg-error-glow/10 text-on-surface-variant hover:text-error-glow transition-colors">
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        ))}
      </div>

      {Notification.permission !== "granted" && reminders.length > 0 && (
        <div className="glass-card p-4 text-center animate-float-up">
          <p className="text-xs text-warning-glow font-body mb-2">Enable browser notifications to get reminded</p>
          <button onClick={requestPermission} className="text-xs font-bold text-primary font-body">Enable Now</button>
        </div>
      )}
    </div>
  );
};

export default RemindersScreen;

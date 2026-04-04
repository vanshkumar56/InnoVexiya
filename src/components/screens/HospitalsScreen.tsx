import { useState, useEffect, useRef } from "react";
import { MapPin, Navigation } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

// Fix default marker icon
const defaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

const userIcon = L.divIcon({
  className: "",
  html: `<div style="width:18px;height:18px;background:hsl(160,84%,39%);border:3px solid white;border-radius:50%;box-shadow:0 0 12px hsl(160 84% 39%/0.6)"></div>`,
  iconSize: [18, 18],
  iconAnchor: [9, 9],
});

interface Hospital {
  name: string;
  lat: number;
  lng: number;
  distance: string;
  status: string;
  statusColor: string;
}

const HospitalsScreen = () => {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const [userPos, setUserPos] = useState<{ lat: number; lng: number } | null>(null);
  const [hospitals, setHospitals] = useState<Hospital[]>([]);

  // Get user location
  useEffect(() => {
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const { latitude: lat, longitude: lng } = pos.coords;
        setUserPos({ lat, lng });
        setHospitals([
          { name: "City Hospital", lat: lat + 0.008, lng: lng + 0.005, distance: "0.8 mi", status: "Open Now", statusColor: "text-success-glow" },
          { name: "Central Clinic", lat: lat - 0.005, lng: lng + 0.01, distance: "1.2 mi", status: "Open Now", statusColor: "text-success-glow" },
          { name: "Community Health Center", lat: lat + 0.012, lng: lng - 0.008, distance: "2.1 mi", status: "Closing in 1h", statusColor: "text-warning-glow" },
        ]);
      },
      () => {
        const fallback = { lat: 26.2183, lng: 78.1828 };
        setUserPos(fallback);
        setHospitals([
          { name: "City Hospital", lat: 26.225, lng: 78.188, distance: "0.8 mi", status: "Open Now", statusColor: "text-success-glow" },
          { name: "Central Clinic", lat: 26.212, lng: 78.192, distance: "1.2 mi", status: "Open Now", statusColor: "text-success-glow" },
          { name: "Community Health Center", lat: 26.230, lng: 78.175, distance: "2.1 mi", status: "Closing in 1h", statusColor: "text-warning-glow" },
        ]);
      }
    );
  }, []);

  // Initialize and update map
  useEffect(() => {
    if (!mapRef.current || !userPos) return;

    // If map already exists, just update view
    if (mapInstanceRef.current) {
      mapInstanceRef.current.setView([userPos.lat, userPos.lng], 14);
      return;
    }

    const map = L.map(mapRef.current, { zoomControl: true, attributionControl: true }).setView(
      [userPos.lat, userPos.lng],
      14
    );
    mapInstanceRef.current = map;

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    // User marker
    L.marker([userPos.lat, userPos.lng], { icon: userIcon })
      .addTo(map)
      .bindPopup("Your Location");

    // Hospital markers
    hospitals.forEach((h) => {
      L.marker([h.lat, h.lng], { icon: defaultIcon })
        .addTo(map)
        .bindPopup(`<strong>${h.name}</strong><br/>${h.distance} • ${h.status}`);
    });

    // Fix map size after render
    setTimeout(() => map.invalidateSize(), 100);

    return () => {
      map.remove();
      mapInstanceRef.current = null;
    };
  }, [userPos, hospitals]);

  return (
    <div className="pt-16 pb-24 max-w-lg mx-auto">
      {/* Map */}
      <div className="relative h-80 overflow-hidden animate-float-up rounded-b-3xl">
        <div ref={mapRef} style={{ height: "100%", width: "100%", zIndex: 0 }} />
        <div
          className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-background to-transparent pointer-events-none"
          style={{ zIndex: 1000 }}
        />
      </div>

      <div className="px-4 space-y-5 mt-4">
        <div className="flex items-center justify-between animate-float-up" style={{ animationDelay: "0.1s" }}>
          <div>
            <h1 className="font-display text-2xl font-bold text-foreground">Nearby Facilities</h1>
            <p className="text-primary text-sm font-body mt-1">{hospitals.length} medical centers found</p>
          </div>
          {userPos && (
            <div className="flex items-center gap-1.5 text-xs text-success-glow font-body font-medium">
              <Navigation className="w-3.5 h-3.5" />
              GPS Active
            </div>
          )}
        </div>

        <div className="space-y-3">
          {hospitals.map((h, i) => (
            <div
              key={h.name}
              className="glass-card p-5 flex items-center gap-4 animate-float-up"
              style={{ animationDelay: `${0.15 + i * 0.05}s` }}
            >
              <div className="w-10 h-10 rounded-xl bg-[hsl(var(--surface-container-high))] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5 text-primary" />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-foreground">{h.name}</h3>
                <p className="text-sm font-body text-on-surface-variant">
                  {h.distance} • <span className={h.statusColor}>{h.status}</span>
                </p>
              </div>
              <button
                onClick={() =>
                  window.open(`https://www.google.com/maps/dir/?api=1&destination=${h.lat},${h.lng}`, "_blank")
                }
                className="px-5 py-2.5 rounded-xl btn-gradient-primary text-sm font-bold tracking-wider hover:scale-105 active:scale-95 transition-transform"
              >
                GO
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HospitalsScreen;

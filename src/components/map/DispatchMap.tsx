import { MapContainer, TileLayer, Marker, Polyline, CircleMarker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { useMapStore } from '@/store/mapStore';
import { useAmbulanceAnimation } from '@/hooks/useAmbulanceAnimation';
import { useDispatchStore } from '@/store/dispatchStore';
import { DispatchPhase } from '@/types/ambulo';
import { useEffect } from 'react';
import DriverHUD from '@/components/dashboard/DriverHUD';

const ambulanceIcon = L.divIcon({
  className: '',
  iconSize: [36, 36],
  iconAnchor: [18, 18],
  html: `
    <div style="position:relative;width:36px;height:36px;">
      <div style="position:absolute;inset:-6px;border-radius:50%;background:rgba(0,240,255,.15);animation:ping 1.6s ease-out infinite;"></div>
      <div style="position:absolute;inset:0;border-radius:50%;background:#0b1120;border:2px solid #00f0ff;box-shadow:0 0 14px rgba(0,240,255,.7);display:grid;place-items:center;color:#00f0ff;font-weight:700;font-size:14px;">🚑</div>
    </div>
    <style>@keyframes ping{0%{transform:scale(.8);opacity:.9}100%{transform:scale(1.8);opacity:0}}</style>
  `,
});

const patientIcon = L.divIcon({
  className: '',
  iconSize: [28, 28],
  iconAnchor: [14, 28],
  html: `<div style="width:28px;height:28px;color:#ff2d55;filter:drop-shadow(0 0 6px rgba(255,45,85,.7));">
    <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C8 2 5 5 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-4-3-7-7-7zm0 9.5a2.5 2.5 0 110-5 2.5 2.5 0 010 5z"/></svg>
  </div>`,
});

const hospitalIcon = L.divIcon({
  className: '',
  iconSize: [32, 32],
  iconAnchor: [16, 16],
  html: `<div style="width:32px;height:32px;background:#00ff88;border-radius:6px;display:grid;place-items:center;box-shadow:0 0 12px rgba(0,255,136,.7);color:#060d18;font-weight:900;font-size:22px;line-height:1;">+</div>`,
});

function FitBounds() {
  const map = useMap();
  const r1 = useMapStore((s) => s.route1);
  const r2 = useMapStore((s) => s.route2);
  const showR2 = useMapStore((s) => s.showRoute2);
  useEffect(() => {
    const pts = showR2 ? [...r1, ...r2] : r1;
    if (pts.length) {
      map.fitBounds(L.latLngBounds(pts.map((p) => [p.lat, p.lng])), { padding: [40, 40] });
    }
  }, [showR2]); // eslint-disable-line
  return null;
}

export default function DispatchMap() {
  const {
    ambulanceLat, ambulanceLng,
    patientLat, patientLng,
    hospitalLat, hospitalLng,
    route1, route2, showHospitalMarker, showRoute2, showDriverHUD, intersectionMarkers,
  } = useMapStore();
  const phase = useDispatchStore((s) => s.phase);

  useAmbulanceAnimation({
    route: route1,
    active: phase === DispatchPhase.EN_ROUTE_PATIENT,
    segmentDurationMs: 350,
  });
  useAmbulanceAnimation({
    route: route2,
    active: showRoute2 && (phase === DispatchPhase.EN_ROUTE_HOSPITAL || phase === DispatchPhase.AT_PATIENT),
    segmentDurationMs: 350,
  });

  return (
    <div className="relative w-full h-full">
      <MapContainer
        center={[13.04, 80.235]}
        zoom={13}
        zoomControl
        className="w-full h-full"
        attributionControl
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
          attribution='&copy; OpenStreetMap &copy; CARTO'
          subdomains="abcd"
        />
        <FitBounds />

        <Polyline
          positions={route1.map((p) => [p.lat, p.lng] as [number, number])}
          pathOptions={{ color: '#00f0ff', weight: 4, opacity: 0.85, dashArray: '6 6' }}
        />
        {showRoute2 && (
          <Polyline
            positions={route2.map((p) => [p.lat, p.lng] as [number, number])}
            pathOptions={{ color: '#00ff88', weight: 4, opacity: 0.9 }}
          />
        )}

        {intersectionMarkers.map((m, i) => (
          <CircleMarker
            key={i}
            center={[m.lat, m.lng]}
            radius={4}
            pathOptions={{ color: '#00f0ff', fillColor: '#00f0ff', fillOpacity: 0.9, weight: 1 }}
          />
        ))}

        <Marker position={[patientLat, patientLng]} icon={patientIcon} />
        {showHospitalMarker && <Marker position={[hospitalLat, hospitalLng]} icon={hospitalIcon} />}
        <Marker position={[ambulanceLat, ambulanceLng]} icon={ambulanceIcon} />
      </MapContainer>

      {/* Top-left tactical HUD */}
      <div className="absolute top-4 left-4 z-[400] card-tactical px-3 py-2 bg-card-t/90 backdrop-blur">
        <div className="text-[9px] tracking-widest text-muted-t">TACTICAL OVERWATCH</div>
        <div className="text-cyan-glow font-mono text-sm">CHENNAI · ZONE 4</div>
      </div>

      {showDriverHUD && <DriverHUD />}
    </div>
  );
}

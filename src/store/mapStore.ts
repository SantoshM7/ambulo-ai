import { create } from 'zustand';
import type { LatLng } from '@/types/ambulo';

// Chennai-area sample coordinates
const PATIENT: LatLng = { lat: 13.042, lng: 80.235 };
const AMBULANCE_START: LatLng = { lat: 13.005, lng: 80.205 };
const HOSPITAL: LatLng = { lat: 13.082, lng: 80.270 };

// Generate a smoothed polyline between two points
function buildRoute(from: LatLng, to: LatLng, steps = 60): LatLng[] {
  const pts: LatLng[] = [];
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    // add slight sinusoidal jitter to mimic a road
    const jitter = Math.sin(t * Math.PI * 4) * 0.003;
    pts.push({
      lat: from.lat + (to.lat - from.lat) * t + jitter * 0.5,
      lng: from.lng + (to.lng - from.lng) * t + jitter,
    });
  }
  return pts;
}

const route1 = buildRoute(AMBULANCE_START, PATIENT);
const route2 = buildRoute(PATIENT, HOSPITAL);

interface MapState {
  ambulanceLat: number;
  ambulanceLng: number;
  patientLat: number;
  patientLng: number;
  hospitalLat: number;
  hospitalLng: number;
  route1: LatLng[];
  route2: LatLng[];
  stepIndex1: number;
  stepIndex2: number;
  fraction1: number;
  fraction2: number;
  showHospitalMarker: boolean;
  showDriverHUD: boolean;
  showRoute2: boolean;
  intersectionMarkers: LatLng[];
  setAmbulancePos: (lat: number, lng: number) => void;
  setStep1: (i: number, f: number) => void;
  setStep2: (i: number, f: number) => void;
  showHUD: () => void;
  revealHospital: (lat: number, lng: number) => void;
}

export const useMapStore = create<MapState>((set) => ({
  ambulanceLat: AMBULANCE_START.lat,
  ambulanceLng: AMBULANCE_START.lng,
  patientLat: PATIENT.lat,
  patientLng: PATIENT.lng,
  hospitalLat: HOSPITAL.lat,
  hospitalLng: HOSPITAL.lng,
  route1,
  route2,
  stepIndex1: 0,
  stepIndex2: 0,
  fraction1: 0,
  fraction2: 0,
  showHospitalMarker: false,
  showDriverHUD: true,
  showRoute2: false,
  intersectionMarkers: [
    { lat: 13.018, lng: 80.215 },
    { lat: 13.028, lng: 80.222 },
    { lat: 13.038, lng: 80.230 },
  ],
  setAmbulancePos: (lat, lng) => set({ ambulanceLat: lat, ambulanceLng: lng }),
  setStep1: (i, f) => set({ stepIndex1: i, fraction1: f }),
  setStep2: (i, f) => set({ stepIndex2: i, fraction2: f }),
  showHUD: () => set({ showDriverHUD: true }),
  revealHospital: (lat, lng) => set({ showHospitalMarker: true, showRoute2: true, hospitalLat: lat, hospitalLng: lng }),
}));

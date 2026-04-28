import { create } from 'zustand';
import type { TelemetryReading } from '@/types/ambulo';

interface VitalsState {
  bpm: number;
  spo2: number;
  temperature: number;
  bpSystolic: number;
  bpDiastolic: number;
  speed: number;
  history: TelemetryReading[];
  push: (r: TelemetryReading) => void;
  setSpeed: (s: number) => void;
}

export const useVitalsStore = create<VitalsState>((set) => ({
  bpm: 88,
  spo2: 97,
  temperature: 99.1,
  bpSystolic: 128,
  bpDiastolic: 84,
  speed: 62,
  history: [],
  push: (r) => set((s) => ({
    bpm: r.bpm,
    spo2: r.spo2,
    temperature: r.temperature,
    bpSystolic: r.bpSystolic,
    bpDiastolic: r.bpDiastolic,
    speed: r.speed,
    history: [...s.history.slice(-59), r],
  })),
  setSpeed: (speed) => set({ speed }),
}));

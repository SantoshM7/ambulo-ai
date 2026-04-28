// Mock telemetry + dispatch simulator (used when no socket server is connected).
import { useVitalsStore } from '@/store/vitalsStore';
import { useDispatchStore } from '@/store/dispatchStore';
import { useMapStore } from '@/store/mapStore';
import { useLogStore } from '@/store/logStore';
import { DispatchPhase } from '@/types/ambulo';

let started = false;

export function startSimulator() {
  if (started) return;
  started = true;

  // Vitals tick @ 2Hz
  setInterval(() => {
    const prev = useVitalsStore.getState();
    const jitter = (n: number, j: number) => n + (Math.random() - 0.5) * j;
    useVitalsStore.getState().push({
      bpm: Math.max(60, Math.min(140, jitter(prev.bpm, 4))),
      spo2: Math.max(88, Math.min(100, jitter(prev.spo2, 0.6))),
      temperature: jitter(prev.temperature, 0.1),
      bpSystolic: Math.round(jitter(prev.bpSystolic, 2)),
      bpDiastolic: Math.round(jitter(prev.bpDiastolic, 1.5)),
      lat: useMapStore.getState().ambulanceLat,
      lng: useMapStore.getState().ambulanceLng,
      speed: Math.max(0, Math.min(110, jitter(prev.speed, 6))),
      timestamp: Date.now(),
    });
  }, 500);

  // Phase advancement (demo only)
  setTimeout(() => {
    useDispatchStore.getState().setPhase(DispatchPhase.AT_PATIENT);
    useMapStore.getState().showHUD();
    useLogStore.getState().push('Ambulance arrived at patient location', 'success');
  }, 18000);
}

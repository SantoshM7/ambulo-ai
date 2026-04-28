import { io, Socket } from 'socket.io-client';
import { useDispatchStore } from '@/store/dispatchStore';
import { useMapStore } from '@/store/mapStore';
import { useVitalsStore } from '@/store/vitalsStore';
import { useLogStore } from '@/store/logStore';
import { DispatchPhase, type Allocation, type TelemetryReading } from '@/types/ambulo';

const WS_URL = import.meta.env.VITE_WS_URL || 'http://localhost:4000';

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(WS_URL, {
      autoConnect: false,
      reconnection: true,
      transports: ['websocket'],
    });

    socket.on('connect', () => {
      useLogStore.getState().push('Socket connected', 'success');
    });
    socket.on('disconnect', () => {
      useLogStore.getState().push('Socket disconnected', 'warning');
    });

    socket.on('telemetry:update', (r: TelemetryReading) => {
      useVitalsStore.getState().push(r);
    });

    socket.on('dispatch:update', (p: { phase: DispatchPhase; lat?: number; lng?: number }) => {
      useDispatchStore.getState().setPhase(p.phase);
      if (p.lat && p.lng) useMapStore.getState().setAmbulancePos(p.lat, p.lng);
      if (p.phase === DispatchPhase.AT_PATIENT) useMapStore.getState().showHUD();
      useLogStore.getState().push(`Phase → ${p.phase}`, 'info');
    });

    socket.on('allocation:confirmed', (a: Allocation) => {
      useDispatchStore.getState().setAllocation(a);
      useMapStore.getState().revealHospital(a.hospitalLat, a.hospitalLng);
      useLogStore.getState().push(`Hospital allocated: ${a.hospitalName} (Bed ${a.bedNumber})`, 'success');
    });
  }
  return socket;
}

export function subscribeDispatch(dispatchId: string) {
  const s = getSocket();
  if (!s.connected) s.connect();
  s.emit('subscribe:dispatch', { dispatchId });
}

export function emitDriverLocation(ambulanceId: string, lat: number, lng: number) {
  getSocket().emit('driver:location', { ambulanceId, lat, lng });
}

export function emitConfirmPickup(dispatchId: string) {
  getSocket().emit('driver:confirm-pickup', { dispatchId });
}

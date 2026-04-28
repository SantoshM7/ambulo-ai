import { create } from 'zustand';
import type { LogEntry } from '@/types/ambulo';

interface LogState {
  entries: LogEntry[];
  push: (message: string, type?: LogEntry['type']) => void;
  clear: () => void;
}

export const useLogStore = create<LogState>((set) => ({
  entries: [
    { timestamp: Date.now() - 14000, message: 'WebSocket handshake OK', type: 'success' },
    { timestamp: Date.now() - 12000, message: 'Subscribed dispatch DSP-2410-7741', type: 'info' },
    { timestamp: Date.now() - 9000, message: 'GPS lock acquired (sat=11)', type: 'success' },
    { timestamp: Date.now() - 7000, message: 'Telemetry stream online @ 2Hz', type: 'info' },
    { timestamp: Date.now() - 4000, message: 'Patient vitals nominal', type: 'info' },
  ],
  push: (message, type = 'info') => set((s) => ({
    entries: [...s.entries.slice(-99), { timestamp: Date.now(), message, type }],
  })),
  clear: () => set({ entries: [] }),
}));

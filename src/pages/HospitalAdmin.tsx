import AppShell from '@/components/layout/AppShell';
import { useDispatchStore } from '@/store/dispatchStore';
import { useMapStore } from '@/store/mapStore';
import { useLogStore } from '@/store/logStore';
import type { Ward } from '@/types/ambulo';
import { useState } from 'react';
import { toast } from 'sonner';
import { Bed, CheckCircle2, Hospital } from 'lucide-react';

const INITIAL: Ward[] = [
  { id: 'ICU-A', name: 'CARDIAC ICU · A', type: 'ICU', availableBeds: 2, totalBeds: 8, status: 'PENDING', primary: true },
  { id: 'ER-1', name: 'EMERGENCY · BAY 1', type: 'ER', availableBeds: 4, totalBeds: 12, status: 'STANDBY' },
  { id: 'TRAUMA', name: 'TRAUMA UNIT', type: 'TRAUMA', availableBeds: 1, totalBeds: 6, status: 'STANDBY' },
  { id: 'HDU', name: 'HIGH-DEPENDENCY', type: 'HDU', availableBeds: 3, totalBeds: 10, status: 'STANDBY' },
  { id: 'NEURO', name: 'NEURO ICU', type: 'ICU', availableBeds: 0, totalBeds: 6, status: 'STANDBY' },
  { id: 'PED', name: 'PEDIATRIC ER', type: 'ER', availableBeds: 5, totalBeds: 8, status: 'STANDBY' },
];

const STATUS_STYLES: Record<Ward['status'], string> = {
  PENDING: 'bg-yellow-t/15 border-yellow-t/60 text-yellow-t animate-pulse',
  STANDBY: 'bg-cyan-t/10 border-cyan-t/30 text-cyan-t',
  CONFIRMED: 'bg-green-t/15 border-green-t/60 text-green-t',
};

export default function HospitalAdmin() {
  const [wards, setWards] = useState<Ward[]>(INITIAL);
  const setAllocation = useDispatchStore((s) => s.setAllocation);
  const reveal = useMapStore((s) => s.revealHospital);
  const log = useLogStore((s) => s.push);

  const confirm = (w: Ward) => {
    setWards((prev) => prev.map((x) => (x.id === w.id ? { ...x, status: 'CONFIRMED', availableBeds: Math.max(0, x.availableBeds - 1) } : x)));
    setAllocation({
      wardId: w.id,
      bedNumber: `${w.id}-${Math.floor(Math.random() * 99) + 1}`,
      doctorName: 'Dr. S. Krishnan',
      hospitalName: 'Apollo · Greams Road',
      hospitalLat: 13.082,
      hospitalLng: 13.082, // unused, mapStore uses default
    });
    reveal(13.082, 80.270);
    log(`Allocation confirmed → ${w.name}`, 'success');
    toast.success('Ward Allocation Confirmed', { description: `${w.name} · bed locked` });
  };

  return (
    <AppShell>
      <div className="h-full overflow-auto bg-tactical grid-bg p-6 scan-lines">
        <div className="relative z-10">
          <div className="flex items-baseline justify-between mb-4">
            <div>
              <h1 className="text-2xl text-cyan-glow tracking-widest flex items-center gap-3">
                <Hospital className="w-6 h-6" /> WARD MANAGEMENT CONSOLE
              </h1>
              <div className="text-[11px] tracking-widest text-muted-t font-mono mt-1">APOLLO · GREAMS ROAD · CHENNAI</div>
            </div>
            <div className="card-tactical px-3 py-1.5 font-mono text-xs text-cyan-t">
              INBOUND · 1 · ETA 06:42
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {wards.map((w) => (
              <div
                key={w.id}
                className={`card-tactical p-4 ${w.primary ? 'glow-cyan border-cyan-t/60' : ''} animate-fade-in`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="text-cyan-glow font-bold tracking-widest text-sm">{w.name}</div>
                    <div className="text-[10px] text-muted-t tracking-widest">TYPE · {w.type}</div>
                  </div>
                  <div className={`px-2 py-1 rounded border text-[9px] font-bold tracking-widest ${STATUS_STYLES[w.status]}`}>
                    {w.status === 'PENDING' ? 'PENDING INBOUND' : w.status}
                  </div>
                </div>

                <div className="flex items-center gap-3 my-3">
                  <Bed className="w-5 h-5 text-cyan-t" />
                  <div className="font-mono">
                    <span className={`text-2xl ${w.availableBeds === 0 ? 'text-red-t' : 'text-green-t'}`}>{w.availableBeds}</span>
                    <span className="text-muted-t"> / {w.totalBeds}</span>
                    <span className="text-[10px] text-muted-t tracking-widest ml-2">BEDS AVAILABLE</span>
                  </div>
                </div>

                <div className="h-1.5 rounded bg-tactical border border-cyan-t/20 overflow-hidden">
                  <div
                    className="h-full bg-cyan-t/70"
                    style={{ width: `${(w.availableBeds / w.totalBeds) * 100}%` }}
                  />
                </div>

                {w.primary && w.status !== 'CONFIRMED' && (
                  <button
                    onClick={() => confirm(w)}
                    className="mt-4 w-full py-2.5 rounded border-2 border-green-t text-green-t bg-green-t/10 font-bold tracking-widest text-xs glow-green hover:bg-green-t/20 transition flex items-center justify-center gap-2"
                  >
                    <CheckCircle2 className="w-4 h-4" /> CONFIRM WARD ALLOCATION
                  </button>
                )}
                {w.status === 'CONFIRMED' && (
                  <div className="mt-4 text-center text-[10px] text-green-t tracking-widest font-mono">
                    ▸ BED LOCKED · CREW NOTIFIED
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppShell>
  );
}

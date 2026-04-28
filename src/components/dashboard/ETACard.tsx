import { useDispatchStore } from '@/store/dispatchStore';
import { DispatchPhase } from '@/types/ambulo';
import { useEffect, useState } from 'react';

const PHASE_LABEL: Record<DispatchPhase, string> = {
  [DispatchPhase.EN_ROUTE_PATIENT]: 'EN ROUTE TO PATIENT',
  [DispatchPhase.AT_PATIENT]: 'ON SCENE — STABILIZING',
  [DispatchPhase.EN_ROUTE_HOSPITAL]: 'EN ROUTE TO HOSPITAL',
  [DispatchPhase.DELIVERED]: 'PATIENT DELIVERED',
};

export default function ETACard() {
  const phase = useDispatchStore((s) => s.phase);
  const [eta, setEta] = useState(8 * 60);

  useEffect(() => {
    const i = setInterval(() => setEta((e) => Math.max(0, e - 1)), 1000);
    return () => clearInterval(i);
  }, []);

  const m = Math.floor(eta / 60);
  const s = (eta % 60).toString().padStart(2, '0');

  return (
    <div className="card-tactical p-4 scan-lines">
      <div className="flex items-center justify-between mb-2 relative z-10">
        <span className="text-[10px] tracking-widest text-muted-t">ESTIMATED ARRIVAL</span>
        <span className="text-[10px] tracking-widest text-cyan-t">LIVE</span>
      </div>
      <div className="flex items-end gap-2 relative z-10">
        <span className="font-mono text-5xl text-cyan-glow leading-none">{m}</span>
        <span className="font-mono text-2xl text-cyan-t leading-none mb-1">:{s}</span>
        <span className="text-xs text-muted-t mb-2 ml-2">MIN</span>
      </div>
      <div className="mt-3 text-[11px] tracking-widest text-green-t border-t border-cyan-t/20 pt-2 relative z-10">
        ▸ {PHASE_LABEL[phase]}
      </div>
    </div>
  );
}

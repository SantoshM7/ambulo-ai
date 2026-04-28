import DriverHUD from '@/components/dashboard/DriverHUD';
import { useDispatchStore } from '@/store/dispatchStore';
import { useVitalsStore } from '@/store/vitalsStore';
import { emitConfirmPickup } from '@/lib/socket';
import { useLogStore } from '@/store/logStore';
import { DispatchPhase } from '@/types/ambulo';
import { CheckCircle2, Truck } from 'lucide-react';
import { toast } from 'sonner';
import { useNavigate } from 'react-router-dom';

export default function Driver() {
  const nav = useNavigate();
  const phase = useDispatchStore((s) => s.phase);
  const dispatch = useDispatchStore((s) => s.dispatch);
  const setPhase = useDispatchStore((s) => s.setPhase);
  const setPickup = useDispatchStore((s) => s.setPickupConfirmed);
  const speed = useVitalsStore((s) => s.speed);
  const log = useLogStore((s) => s.push);

  const confirm = () => {
    if (!dispatch) return;
    emitConfirmPickup(dispatch.id);
    setPickup(true);
    setPhase(DispatchPhase.EN_ROUTE_HOSPITAL);
    log('Pickup confirmed by driver — awaiting ward allocation', 'success');
    toast.success('Pickup Confirmed', { description: 'Routing to allocated facility…' });
  };

  return (
    <div className="h-screen w-screen flex flex-col bg-tactical scan-lines">
      <header className="h-14 shrink-0 bg-panel border-b border-red-t/40 flex items-center px-4 gap-3 z-10">
        <button onClick={() => nav('/login')} className="text-muted-t text-xs">◂ EXIT</button>
        <div className="flex items-center gap-2">
          <Truck className="w-5 h-5 text-cyan-t" />
          <span className="text-cyan-glow font-bold tracking-widest">UNIT AMB-04</span>
        </div>
        <div className="ml-auto flex items-center gap-2 px-3 py-1 rounded bg-red-t/15 border border-red-t animate-pulse-red">
          <span className="w-2 h-2 rounded-full bg-red-t animate-blink" />
          <span className="text-red-glow text-[11px] tracking-widest font-bold">{phase}</span>
        </div>
      </header>

      <div className="flex-1 grid-bg relative grid place-items-center">
        <div className="text-center relative z-10">
          <div className="font-mono text-[11px] text-muted-t tracking-widest mb-2">CURRENT VELOCITY</div>
          <div className="font-mono text-[120px] text-cyan-glow leading-none">{speed.toFixed(0)}</div>
          <div className="font-mono text-cyan-t tracking-widest">KM / H</div>

          <div className="mt-8 inline-flex items-center gap-2 px-4 py-2 card-tactical">
            <span className="text-[10px] text-muted-t tracking-widest">DISPATCH</span>
            <span className="font-mono text-cyan-t">{dispatch?.id}</span>
          </div>
        </div>
      </div>

      <div className="shrink-0 p-3 space-y-3 bg-panel border-t border-cyan-t/20">
        <DriverHUD floating={false} />
        <button
          onClick={confirm}
          disabled={phase !== DispatchPhase.AT_PATIENT}
          className={`w-full py-4 rounded border-2 font-bold tracking-[0.25em] flex items-center justify-center gap-2 transition ${
            phase === DispatchPhase.AT_PATIENT
              ? 'bg-green-t/20 border-green-t text-green-t glow-green animate-pulse-green'
              : 'bg-card-t border-muted-t/30 text-muted-t cursor-not-allowed'
          }`}
        >
          <CheckCircle2 className="w-5 h-5" />
          {phase === DispatchPhase.AT_PATIENT ? 'CONFIRM PATIENT PICKUP' : 'ON ROUTE — PICKUP LOCKED'}
        </button>
      </div>
    </div>
  );
}

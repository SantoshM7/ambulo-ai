import { useDispatchStore } from '@/store/dispatchStore';
import { useElapsed } from '@/hooks/useElapsed';
import { formatElapsed } from '@/lib/format';
import { Siren } from 'lucide-react';

export default function EmergencyBanner() {
  const dispatch = useDispatchStore((s) => s.dispatch);
  const elapsed = useElapsed(dispatch?.startedAt ?? Date.now());
  if (!dispatch) return null;

  return (
    <div className="card-tactical border-red-t/60 animate-pulse-red p-3 flex items-center gap-3">
      <div className="w-10 h-10 rounded bg-red-t/20 grid place-items-center">
        <Siren className="w-5 h-5 text-red-t animate-blink" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="text-red-glow text-xs font-bold tracking-widest">EMERGENCY DISPATCH ACTIVE</div>
        <div className="font-mono text-[11px] text-muted-t truncate">{dispatch.id} · {dispatch.emergencyType}</div>
      </div>
      <div className="text-right">
        <div className="font-mono text-lg text-red-t leading-none">{formatElapsed(elapsed)}</div>
        <div className="text-[9px] text-muted-t tracking-wider">ELAPSED</div>
      </div>
    </div>
  );
}

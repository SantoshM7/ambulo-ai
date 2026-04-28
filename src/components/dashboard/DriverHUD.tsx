import { useDispatchStore } from '@/store/dispatchStore';
import { useMapStore } from '@/store/mapStore';
import { useVitalsStore } from '@/store/vitalsStore';
import { DispatchPhase } from '@/types/ambulo';
import { ArrowUpRight, AlertTriangle } from 'lucide-react';

export default function DriverHUD({ floating = true }: { floating?: boolean }) {
  const phase = useDispatchStore((s) => s.phase);
  const speed = useVitalsStore((s) => s.speed);
  const intersections = useMapStore((s) => s.intersectionMarkers);
  const next = intersections[0];

  const wrap = floating
    ? 'absolute bottom-4 right-4 w-72 z-[400]'
    : 'w-full';

  return (
    <div className={`${wrap} card-tactical p-3 bg-card-t/95 backdrop-blur scan-lines animate-slide-in-right`}>
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-2">
          <span className="text-[10px] tracking-widest text-cyan-t">DRIVER HUD</span>
          <span className="text-[10px] tracking-widest text-green-t font-mono">{phase}</span>
        </div>

        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded bg-cyan-t/15 grid place-items-center border border-cyan-t/40">
            <ArrowUpRight className="w-5 h-5 text-cyan-t" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-cyan-glow leading-tight">TURN RIGHT IN 220 m</div>
            <div className="text-[10px] text-muted-t truncate">onto Mount Road · NH-32</div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2">
          <div className="bg-tactical/50 rounded p-1.5 border border-cyan-t/20">
            <div className="text-[9px] text-muted-t tracking-widest">SPEED</div>
            <div className="font-mono text-lg text-cyan-glow">{speed.toFixed(0)} <span className="text-[10px] text-muted-t">km/h</span></div>
          </div>
          <div className="bg-yellow-t/10 rounded p-1.5 border border-yellow-t/40">
            <div className="text-[9px] text-yellow-t tracking-widest flex items-center gap-1">
              <AlertTriangle className="w-2.5 h-2.5" /> NEXT
            </div>
            <div className="font-mono text-[11px] text-yellow-t">JCT {next?.lat.toFixed(3)}</div>
            <div className="text-[9px] text-muted-t">signal sync OK</div>
          </div>
        </div>
      </div>
    </div>
  );
}

import { useMapStore } from '@/store/mapStore';
import { useVitalsStore } from '@/store/vitalsStore';
import { formatCoord } from '@/lib/format';
import { Navigation } from 'lucide-react';

export default function GPSLockCard() {
  const lat = useMapStore((s) => s.ambulanceLat);
  const lng = useMapStore((s) => s.ambulanceLng);
  const speed = useVitalsStore((s) => s.speed);

  return (
    <div className="card-tactical p-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Navigation className="w-3.5 h-3.5 text-green-t" />
          <span className="text-[10px] tracking-widest text-green-t">GPS LOCK ✓</span>
        </div>
        <span className="text-[9px] text-muted-t">SAT 11/12</span>
      </div>
      <div className="grid grid-cols-2 gap-2">
        <div>
          <div className="text-[9px] text-muted-t tracking-widest">SPEED</div>
          <div className="font-mono text-xl text-cyan-glow">{speed.toFixed(0)}<span className="text-xs ml-1 text-muted-t">km/h</span></div>
        </div>
        <div className="text-right">
          <div className="text-[9px] text-muted-t tracking-widest">COORDS</div>
          <div className="font-mono text-[11px] text-cyan-t">{formatCoord(lat)}</div>
          <div className="font-mono text-[11px] text-cyan-t">{formatCoord(lng)}</div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Activity } from 'lucide-react';

export default function Loader({ onDone }: { onDone: () => void }) {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const start = Date.now();
    const i = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / 2000);
      setProgress(t * 100);
      if (t >= 1) {
        clearInterval(i);
        setTimeout(onDone, 200);
      }
    }, 30);
    return () => clearInterval(i);
  }, [onDone]);

  return (
    <div className="fixed inset-0 bg-tactical grid-bg grid place-items-center scan-lines z-[9999]">
      <div className="text-center relative z-10">
        <div className="flex items-center justify-center gap-3 mb-6">
          <div className="w-14 h-14 rounded bg-red-t/15 border-2 border-red-t grid place-items-center glow-red animate-pulse-red">
            <Activity className="w-7 h-7 text-red-t" />
          </div>
          <div className="text-left">
            <div className="text-3xl font-bold tracking-widest text-cyan-glow">AMBULO<span className="text-red-t">·</span>AI</div>
            <div className="text-[10px] tracking-[0.4em] text-muted-t">REAL-TIME DISPATCH COMMAND</div>
          </div>
        </div>

        <div className="w-80 h-1.5 bg-card-t border border-cyan-t/30 rounded overflow-hidden mx-auto">
          <div className="h-full bg-cyan-t glow-cyan transition-all" style={{ width: `${progress}%` }} />
        </div>
        <div className="mt-3 font-mono text-[10px] text-cyan-t tracking-widest">
          INITIALIZING TELEMETRY · {progress.toFixed(0)}%
        </div>
        <div className="mt-1 font-mono text-[9px] text-muted-t">SECURE TLS · GEO-LOCK · OP CHANNEL</div>
      </div>
    </div>
  );
}

import { useLogStore } from '@/store/logStore';
import { formatTime } from '@/lib/format';
import { useEffect, useRef } from 'react';

const TYPE_COLOR = {
  info: 'text-cyan-t',
  success: 'text-green-t',
  warning: 'text-yellow-t',
  error: 'text-red-t',
};

export default function TelemetryLog() {
  const entries = useLogStore((s) => s.entries);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (ref.current) ref.current.scrollTop = ref.current.scrollHeight;
  }, [entries]);

  return (
    <div className="card-tactical p-2 flex-1 min-h-0 flex flex-col">
      <div className="text-[10px] tracking-widest text-muted-t mb-1 px-1 flex items-center justify-between">
        <span>▸ TELEMETRY LOG</span>
        <span className="text-cyan-t animate-blink">●</span>
      </div>
      <div ref={ref} className="flex-1 overflow-y-auto font-mono text-[10px] space-y-0.5 pr-1">
        {entries.map((e, i) => (
          <div key={i} className="flex gap-2">
            <span className="text-muted-t shrink-0">{formatTime(e.timestamp)}</span>
            <span className={TYPE_COLOR[e.type]}>›</span>
            <span className="text-foreground/80 truncate">{e.message}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

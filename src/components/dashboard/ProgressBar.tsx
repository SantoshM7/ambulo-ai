import { useDispatchStore } from '@/store/dispatchStore';
import { DispatchPhase } from '@/types/ambulo';
import { Check } from 'lucide-react';

const STEPS = [
  { phase: DispatchPhase.EN_ROUTE_PATIENT, label: 'DISPATCH' },
  { phase: DispatchPhase.AT_PATIENT, label: 'ON SCENE' },
  { phase: DispatchPhase.EN_ROUTE_HOSPITAL, label: 'TRANSPORT' },
  { phase: DispatchPhase.DELIVERED, label: 'HANDOFF' },
];

export default function ProgressBar() {
  const phase = useDispatchStore((s) => s.phase);
  const idx = STEPS.findIndex((s) => s.phase === phase);

  return (
    <div className="card-tactical p-3">
      <div className="flex items-center">
        {STEPS.map((step, i) => {
          const done = i < idx;
          const active = i === idx;
          return (
            <div key={step.label} className="flex-1 flex items-center">
              <div className="flex flex-col items-center flex-1">
                <div
                  className={`w-7 h-7 rounded-full grid place-items-center text-[10px] font-bold border transition-all ${
                    done
                      ? 'bg-green-t/20 border-green-t text-green-t'
                      : active
                      ? 'bg-cyan-t/20 border-cyan-t text-cyan-t glow-cyan animate-pulse'
                      : 'bg-card-t border-muted-t/40 text-muted-t'
                  }`}
                >
                  {done ? <Check className="w-3.5 h-3.5" /> : i + 1}
                </div>
                <div className={`mt-1 text-[9px] tracking-widest ${active ? 'text-cyan-t' : done ? 'text-green-t' : 'text-muted-t'}`}>
                  {step.label}
                </div>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`h-0.5 flex-1 mx-1 mb-4 ${i < idx ? 'bg-green-t' : 'bg-muted-t/30'}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

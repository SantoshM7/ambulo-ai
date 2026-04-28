import { useDispatchStore } from '@/store/dispatchStore';
import { useLogStore } from '@/store/logStore';
import { Zap } from 'lucide-react';
import { toast } from 'sonner';

export default function GreenCorridorButton() {
  const corridor = useDispatchStore((s) => s.corridorActive);
  const setCorridor = useDispatchStore((s) => s.setCorridorActive);
  const log = useLogStore((s) => s.push);

  const handle = () => {
    if (corridor) return;
    setCorridor(true);
    log('GREEN CORRIDOR ACTIVATED · 17 signals synchronized', 'success');
    toast.success('Green Corridor Active', {
      description: 'Traffic signals synced along route. ETA reduced ~3 min.',
    });
  };

  return (
    <button
      onClick={handle}
      disabled={corridor}
      className={`w-full p-3 rounded border-2 font-bold tracking-widest text-sm transition-all flex items-center justify-center gap-2 ${
        corridor
          ? 'bg-green-t/20 border-green-t text-green-t animate-pulse-green cursor-default'
          : 'bg-green-t/10 border-green-t/60 text-green-t hover:bg-green-t/20 hover:border-green-t glow-green'
      }`}
    >
      <Zap className={`w-4 h-4 ${corridor ? 'animate-blink' : ''}`} />
      {corridor ? 'CORRIDOR ACTIVE' : 'ACTIVATE GREEN CORRIDOR'}
    </button>
  );
}

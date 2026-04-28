import { useDispatchStore } from '@/store/dispatchStore';

interface Pill {
  label: string;
  ok: boolean;
}

export default function SystemStatus() {
  const corridor = useDispatchStore((s) => s.corridorActive);
  const pills: Pill[] = [
    { label: 'WS', ok: true },
    { label: 'GPS', ok: true },
    { label: 'TELEM', ok: true },
    { label: 'CORRIDOR', ok: corridor },
  ];

  return (
    <div className="card-tactical p-3">
      <div className="text-[10px] tracking-widest text-muted-t mb-2">SYSTEM STATUS</div>
      <div className="grid grid-cols-4 gap-2">
        {pills.map((p) => (
          <div
            key={p.label}
            className={`px-2 py-1.5 rounded text-center border text-[10px] font-bold tracking-wider ${
              p.ok
                ? 'bg-green-t/10 border-green-t/40 text-green-t'
                : 'bg-red-t/10 border-red-t/40 text-red-t animate-blink'
            }`}
          >
            <div className={`w-1.5 h-1.5 rounded-full mx-auto mb-1 ${p.ok ? 'bg-green-t' : 'bg-red-t'}`} />
            {p.label}
          </div>
        ))}
      </div>
    </div>
  );
}

import AppShell from '@/components/layout/AppShell';

interface Row {
  id: string;
  date: string;
  patient: string;
  type: string;
  unit: string;
  hospital: string;
  duration: string;
  status: 'DELIVERED' | 'CANCELLED';
}

const ROWS: Row[] = [
  { id: 'DSP-2410-7741', date: '2026-04-27 09:14', patient: 'M. Rajan, 54', type: 'CARDIAC', unit: 'AMB-04', hospital: 'Apollo · Greams', duration: '14:22', status: 'DELIVERED' },
  { id: 'DSP-2410-7732', date: '2026-04-27 08:01', patient: 'P. Iyer, 38', type: 'TRAUMA', unit: 'AMB-12', hospital: 'MIOT', duration: '09:11', status: 'DELIVERED' },
  { id: 'DSP-2410-7720', date: '2026-04-27 06:42', patient: 'R. Devi, 67', type: 'STROKE', unit: 'AMB-07', hospital: 'Fortis Malar', duration: '17:50', status: 'DELIVERED' },
  { id: 'DSP-2410-7714', date: '2026-04-27 04:08', patient: 'A. Khan, 21', type: 'TRAUMA', unit: 'AMB-02', hospital: '—', duration: '02:18', status: 'CANCELLED' },
  { id: 'DSP-2410-7705', date: '2026-04-26 23:56', patient: 'L. Menon, 45', type: 'CARDIAC', unit: 'AMB-09', hospital: 'Apollo · Greams', duration: '12:34', status: 'DELIVERED' },
  { id: 'DSP-2410-7701', date: '2026-04-26 22:11', patient: 'V. Naidu, 71', type: 'RESPIRATORY', unit: 'AMB-11', hospital: 'Kauvery', duration: '08:09', status: 'DELIVERED' },
];

export default function History() {
  return (
    <AppShell>
      <div className="h-full overflow-auto bg-tactical p-6 scan-lines">
        <div className="relative z-10">
          <h1 className="text-2xl text-cyan-glow tracking-widest mb-1">DISPATCH HISTORY</h1>
          <div className="text-[11px] tracking-widest text-muted-t font-mono mb-4">SHIFT LOG · LAST 24 HOURS</div>

          <div className="card-tactical overflow-hidden">
            <table className="w-full text-sm">
              <thead className="bg-panel border-b border-cyan-t/30">
                <tr className="text-left text-[10px] tracking-widest text-cyan-t">
                  {['DISPATCH', 'TIMESTAMP', 'PATIENT', 'TYPE', 'UNIT', 'HOSPITAL', 'DURATION', 'STATUS'].map((h) => (
                    <th key={h} className="px-3 py-2.5">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="font-mono text-xs">
                {ROWS.map((r, i) => (
                  <tr key={r.id} className={`border-b border-cyan-t/10 hover:bg-cyan-t/5 ${i % 2 ? 'bg-tactical/30' : ''}`}>
                    <td className="px-3 py-2.5 text-cyan-t">{r.id}</td>
                    <td className="px-3 py-2.5 text-muted-t">{r.date}</td>
                    <td className="px-3 py-2.5">{r.patient}</td>
                    <td className="px-3 py-2.5 text-yellow-t">{r.type}</td>
                    <td className="px-3 py-2.5">{r.unit}</td>
                    <td className="px-3 py-2.5 text-muted-t">{r.hospital}</td>
                    <td className="px-3 py-2.5">{r.duration}</td>
                    <td className="px-3 py-2.5">
                      <span className={`px-2 py-0.5 rounded border text-[10px] tracking-widest ${
                        r.status === 'DELIVERED'
                          ? 'border-green-t/50 text-green-t bg-green-t/10'
                          : 'border-red-t/50 text-red-t bg-red-t/10'
                      }`}>{r.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </AppShell>
  );
}

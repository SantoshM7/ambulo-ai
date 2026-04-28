import { useVitalsStore } from '@/store/vitalsStore';

export default function PatientVitals() {
  const { bpm, spo2, temperature, bpSystolic, bpDiastolic } = useVitalsStore();

  const bpmClass = bpm > 100 ? 'text-red-glow' : bpm < 60 ? 'text-yellow-t' : 'text-green-glow';
  const spo2Class = spo2 < 92 ? 'text-red-glow' : 'text-green-glow';

  return (
    <div className="grid grid-cols-2 gap-2">
      <Vital label="BPM" value={bpm.toFixed(0)} unit="" valueClass={bpmClass} />
      <Vital label="SPO2" value={spo2.toFixed(0)} unit="%" valueClass={spo2Class} />
      <Vital label="TEMP" value={temperature.toFixed(1)} unit="°F" valueClass="text-cyan-glow" />
      <Vital label="BP" value={`${bpSystolic}/${bpDiastolic}`} unit="" valueClass="text-cyan-glow" small />
    </div>
  );
}

function Vital({ label, value, unit, valueClass, small }: { label: string; value: string; unit: string; valueClass: string; small?: boolean }) {
  return (
    <div className="card-tactical p-2.5">
      <div className="text-[9px] tracking-widest text-muted-t">{label}</div>
      <div className={`font-mono ${small ? 'text-xl' : 'text-2xl'} ${valueClass} leading-tight`}>
        {value}
        {unit && <span className="text-[10px] ml-1 text-muted-t">{unit}</span>}
      </div>
    </div>
  );
}

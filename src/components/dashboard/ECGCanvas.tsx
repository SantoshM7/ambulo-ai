import { useEffect, useRef } from 'react';
import { useVitalsStore } from '@/store/vitalsStore';

export default function ECGCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  const bpm = useVitalsStore((s) => s.bpm);
  const bpmRef = useRef(bpm);
  bpmRef.current = bpm;

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d')!;
    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      const r = canvas.getBoundingClientRect();
      canvas.width = r.width * dpr;
      canvas.height = r.height * dpr;
      ctx.scale(dpr, dpr);
    };
    resize();
    window.addEventListener('resize', resize);

    const points: number[] = [];
    let raf = 0;
    let phase = 0;

    const draw = () => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      const mid = h / 2;
      const speed = bpmRef.current / 60; // beats per second
      phase += speed * 0.05;

      // Generate ECG-shaped sample
      const t = (phase % 1);
      let v = 0;
      if (t < 0.1) v = Math.sin(t * Math.PI * 10) * 0.05;
      else if (t < 0.18) v = -0.15;
      else if (t < 0.22) v = 1.0; // R spike
      else if (t < 0.28) v = -0.4;
      else if (t < 0.5) v = Math.sin((t - 0.28) * Math.PI * 4) * 0.1;
      else v = (Math.random() - 0.5) * 0.04;

      points.push(v);
      if (points.length > w) points.shift();

      // clear with trail
      ctx.fillStyle = 'rgba(6, 13, 24, 0.35)';
      ctx.fillRect(0, 0, w, h);

      // grid
      ctx.strokeStyle = 'rgba(0, 240, 255, 0.05)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 20) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 20) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // waveform
      ctx.strokeStyle = '#00f0ff';
      ctx.shadowColor = '#00f0ff';
      ctx.shadowBlur = 8;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      points.forEach((p, i) => {
        const y = mid - p * (h * 0.35);
        if (i === 0) ctx.moveTo(i, y);
        else ctx.lineTo(i, y);
      });
      ctx.stroke();
      ctx.shadowBlur = 0;

      raf = requestAnimationFrame(draw);
    };
    raf = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <div className="card-tactical p-3">
      <div className="flex items-center justify-between mb-2">
        <span className="text-[10px] tracking-widest text-muted-t">ECG · LEAD II</span>
        <span className="text-[10px] tracking-widest text-cyan-t font-mono">{bpm.toFixed(0)} BPM</span>
      </div>
      <canvas ref={ref} className="w-full h-24 block" />
    </div>
  );
}

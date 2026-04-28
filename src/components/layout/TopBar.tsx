import { Link, useLocation } from 'react-router-dom';
import { Activity, History, Hospital, Truck, LayoutDashboard, LogOut } from 'lucide-react';

const items = [
  { to: '/dashboard', label: 'COMMAND', icon: LayoutDashboard },
  { to: '/driver', label: 'DRIVER', icon: Truck },
  { to: '/hospital-admin', label: 'WARDS', icon: Hospital },
  { to: '/history', label: 'HISTORY', icon: History },
];

export default function TopBar() {
  const loc = useLocation();
  return (
    <header className="h-12 shrink-0 bg-tactical border-b border-cyan-t/20 flex items-center px-4 gap-4 z-50">
      <Link to="/dashboard" className="flex items-center gap-2">
        <div className="w-7 h-7 rounded bg-red-t/20 border border-red-t grid place-items-center glow-red">
          <Activity className="w-4 h-4 text-red-t" />
        </div>
        <div className="leading-none">
          <div className="text-cyan-glow font-bold tracking-widest text-sm">AMBULO<span className="text-red-t">·</span>AI</div>
          <div className="text-[8px] text-muted-t tracking-[0.25em]">DISPATCH COMMAND v2.4</div>
        </div>
      </Link>

      <nav className="flex items-center gap-1 ml-4">
        {items.map((it) => {
          const active = loc.pathname === it.to;
          const Icon = it.icon;
          return (
            <Link
              key={it.to}
              to={it.to}
              className={`px-3 py-1.5 rounded text-[11px] tracking-widest font-bold flex items-center gap-1.5 transition ${
                active
                  ? 'bg-cyan-t/15 text-cyan-glow border border-cyan-t/50'
                  : 'text-muted-t border border-transparent hover:text-cyan-t hover:bg-cyan-t/5'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {it.label}
            </Link>
          );
        })}
      </nav>

      <div className="ml-auto flex items-center gap-3 text-[10px] tracking-widest">
        <span className="text-green-t flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-green-t animate-blink" /> LINK SECURE
        </span>
        <span className="text-muted-t font-mono">OP · DSP-04</span>
        <Link to="/login" className="text-muted-t hover:text-red-t">
          <LogOut className="w-3.5 h-3.5" />
        </Link>
      </div>
    </header>
  );
}

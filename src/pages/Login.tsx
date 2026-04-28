import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Activity, Lock, User } from 'lucide-react';
import { toast } from 'sonner';

// Designated credentials for different roles
const CREDENTIALS = {
  'dispatcher@ambulo.ai': { password: 'dispatch2024', role: 'dispatcher' },
  'driver1@ambulo.ai': { password: 'ambulance123', role: 'driver' },
  'driver2@ambulo.ai': { password: 'ambulance456', role: 'driver' },
  'hospital@ambulo.ai': { password: 'hospital789', role: 'hospital' },
};

export default function Login() {
  const nav = useNavigate();
  const [id, setId] = useState('dispatcher@ambulo.ai');
  const [pw, setPw] = useState('dispatch2024');

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const credentials = CREDENTIALS[id as keyof typeof CREDENTIALS];
    
    if (!credentials) {
      toast.error('Invalid Operator ID', { description: 'Please enter a valid operator ID' });
      return;
    }
    
    if (pw !== credentials.password) {
      toast.error('Authentication Failed', { description: 'Incorrect passcode' });
      return;
    }
    
    // Authentication successful
    let dest = '/dashboard';
    if (credentials.role === 'driver') dest = '/driver';
    else if (credentials.role === 'hospital') dest = '/hospital-admin';
    
    toast.success('Authenticated', { description: `Access granted to ${credentials.role} panel` });
    nav(dest);
  };

  return (
    <div className="h-screen w-screen bg-tactical grid-bg grid place-items-center scan-lines">
      <div className="relative z-10 w-full max-w-md p-8 card-tactical glow-cyan">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 rounded bg-red-t/15 border-2 border-red-t grid place-items-center glow-red">
            <Activity className="w-6 h-6 text-red-t" />
          </div>
          <div>
            <h1 className="text-2xl text-cyan-glow tracking-widest">AMBULO<span className="text-red-t">·</span>AI</h1>
            <div className="text-[10px] text-muted-t tracking-[0.3em]">DISPATCH COMMAND CENTER</div>
          </div>
        </div>

        <div className="border-t border-cyan-t/20 mb-5" />

        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="text-[10px] tracking-widest text-muted-t mb-1 block">OPERATOR ID</label>
            <div className="relative">
              <User className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-t" />
              <input
                value={id}
                onChange={(e) => setId(e.target.value)}
                className="w-full bg-tactical/70 border border-cyan-t/30 focus:border-cyan-t focus:glow-cyan outline-none rounded pl-9 pr-3 py-2.5 font-mono text-sm text-cyan-glow"
              />
            </div>
          </div>
          <div>
            <label className="text-[10px] tracking-widest text-muted-t mb-1 block">PASSCODE</label>
            <div className="relative">
              <Lock className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-cyan-t" />
              <input
                type="password"
                value={pw}
                onChange={(e) => setPw(e.target.value)}
                className="w-full bg-tactical/70 border border-cyan-t/30 focus:border-cyan-t focus:glow-cyan outline-none rounded pl-9 pr-3 py-2.5 font-mono text-sm text-cyan-glow"
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded bg-red-t/15 border-2 border-red-t text-red-t font-bold tracking-[0.3em] glow-red hover:bg-red-t/25 transition"
          >
            ▸ AUTHENTICATE
          </button>
        </form>

        <div className="mt-5 grid grid-cols-1 gap-3 text-center">
          <div className="text-[9px] font-mono space-y-1">
            <div className="text-cyan-t font-bold">AUTHORIZED CREDENTIALS</div>
            <div className="text-muted-t">dispatcher@ambulo.ai : dispatch2024</div>
            <div className="text-muted-t">driver1@ambulo.ai : ambulance123</div>
            <div className="text-muted-t">driver2@ambulo.ai : ambulance456</div>
            <div className="text-muted-t">hospital@ambulo.ai : hospital789</div>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-cyan-t/15 flex items-center justify-between text-[9px] tracking-widest font-mono">
          <span className="text-green-t">● SECURE TLS 1.3</span>
          <span className="text-muted-t">NODE · IND-CHN-04</span>
        </div>
      </div>
    </div>
  );
}

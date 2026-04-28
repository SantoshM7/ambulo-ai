import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { useEffect, useState } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Driver from "./pages/Driver";
import HospitalAdmin from "./pages/HospitalAdmin";
import History from "./pages/History";
import Loader from "./components/Loader";
import { startSimulator } from "./lib/simulator";

const queryClient = new QueryClient();

const App = () => {
  const [booting, setBooting] = useState(true);

  useEffect(() => {
    startSimulator();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Sonner
          position="top-right"
          toastOptions={{
            classNames: {
              toast: 'bg-card-t border border-cyan-t/40 text-foreground font-sans',
              title: 'text-cyan-glow tracking-widest',
              description: 'text-muted-t',
            },
          }}
        />
        {booting && <Loader onDone={() => setBooting(false)} />}
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/driver" element={<Driver />} />
            <Route path="/hospital-admin" element={<HospitalAdmin />} />
            <Route path="/history" element={<History />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;

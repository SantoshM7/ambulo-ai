import EmergencyBanner from '@/components/dashboard/EmergencyBanner';
import ETACard from '@/components/dashboard/ETACard';
import ProgressBar from '@/components/dashboard/ProgressBar';
import GPSLockCard from '@/components/dashboard/GPSLockCard';
import SystemStatus from '@/components/dashboard/SystemStatus';
import ECGCanvas from '@/components/dashboard/ECGCanvas';
import PatientVitals from '@/components/dashboard/PatientVitals';
import GreenCorridorButton from '@/components/dashboard/GreenCorridorButton';
import TelemetryLog from '@/components/dashboard/TelemetryLog';

export default function DashboardSidebar() {
  return (
    <aside className="w-[340px] shrink-0 h-full bg-panel border-r border-cyan-t/20 flex flex-col gap-2 p-3 overflow-hidden">
      <EmergencyBanner />
      <ETACard />
      <ProgressBar />
      <GPSLockCard />
      <SystemStatus />
      <ECGCanvas />
      <PatientVitals />
      <GreenCorridorButton />
      <TelemetryLog />
    </aside>
  );
}

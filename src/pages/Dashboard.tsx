import DashboardSidebar from '@/components/dashboard/DashboardSidebar';
import DispatchMap from '@/components/map/DispatchMap';
import AppShell from '@/components/layout/AppShell';

export default function Dashboard() {
  return (
    <AppShell>
      <div className="flex h-full">
        <DashboardSidebar />
        <div className="flex-1 min-w-0 relative">
          <DispatchMap />
        </div>
      </div>
    </AppShell>
  );
}

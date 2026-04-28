import { ReactNode } from 'react';
import TopBar from './TopBar';

export default function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="h-screen flex flex-col bg-tactical">
      <TopBar />
      <main className="flex-1 min-h-0">{children}</main>
    </div>
  );
}

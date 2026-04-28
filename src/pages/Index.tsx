import { useEffect } from 'react';
import { Navigate } from 'react-router-dom';
import { startSimulator } from '@/lib/simulator';

export default function Index() {
  useEffect(() => {
    startSimulator();
  }, []);
  return <Navigate to="/login" replace />;
}

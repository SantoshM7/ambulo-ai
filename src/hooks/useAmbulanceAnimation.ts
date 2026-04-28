import { useEffect } from 'react';
import { useMapStore } from '@/store/mapStore';
import type { LatLng } from '@/types/ambulo';

interface UseAmbulanceAnimationProps {
  route: LatLng[];
  active: boolean;
  segmentDurationMs?: number;
}

export function useAmbulanceAnimation({ route, active, segmentDurationMs = 350 }: UseAmbulanceAnimationProps) {
  const setAmbulancePos = useMapStore((state) => state.setAmbulancePos);

  useEffect(() => {
    if (!active || route.length < 2) return;

    let index = 0;
    setAmbulancePos(route[0].lat, route[0].lng);

    const interval = window.setInterval(() => {
      index += 1;
      if (index >= route.length) {
        index = route.length - 1;
      }
      const point = route[index];
      setAmbulancePos(point.lat, point.lng);
    }, segmentDurationMs);

    return () => window.clearInterval(interval);
  }, [active, route, segmentDurationMs, setAmbulancePos]);
}

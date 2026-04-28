export enum DispatchPhase {
  EN_ROUTE_PATIENT = 'EN_ROUTE_PATIENT',
  AT_PATIENT = 'AT_PATIENT',
  EN_ROUTE_HOSPITAL = 'EN_ROUTE_HOSPITAL',
  DELIVERED = 'DELIVERED',
}

export enum AmbulanceStatus {
  AVAILABLE = 'AVAILABLE',
  DISPATCHED = 'DISPATCHED',
  EN_ROUTE_HOSPITAL = 'EN_ROUTE_HOSPITAL',
  OFFLINE = 'OFFLINE',
}

export interface LatLng {
  lat: number;
  lng: number;
}

export interface TelemetryReading {
  bpm: number;
  spo2: number;
  temperature: number;
  bpSystolic: number;
  bpDiastolic: number;
  lat: number;
  lng: number;
  speed: number;
  timestamp: number;
}

export interface Allocation {
  wardId: string;
  bedNumber: string;
  doctorName: string;
  hospitalName: string;
  hospitalLat: number;
  hospitalLng: number;
}

export interface Dispatch {
  id: string;
  patientName: string;
  emergencyType: string;
  pickupAddress: string;
  startedAt: number;
}

export interface LogEntry {
  timestamp: number;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
}

export interface Ward {
  id: string;
  name: string;
  type: string;
  availableBeds: number;
  totalBeds: number;
  status: 'PENDING' | 'STANDBY' | 'CONFIRMED';
  primary?: boolean;
}

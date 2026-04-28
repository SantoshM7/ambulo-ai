import { create } from 'zustand';
import { DispatchPhase, type Allocation, type Dispatch } from '@/types/ambulo';

interface DispatchState {
  activeDispatchId: string | null;
  dispatch: Dispatch | null;
  phase: DispatchPhase;
  corridorActive: boolean;
  pickupConfirmed: boolean;
  allocation: Allocation | null;
  setDispatch: (d: Dispatch) => void;
  setPhase: (p: DispatchPhase) => void;
  setCorridorActive: (a: boolean) => void;
  setPickupConfirmed: (c: boolean) => void;
  setAllocation: (a: Allocation) => void;
}

export const useDispatchStore = create<DispatchState>((set) => ({
  activeDispatchId: 'DSP-2410-7741',
  dispatch: {
    id: 'DSP-2410-7741',
    patientName: 'M. Rajan, 54',
    emergencyType: 'CARDIAC ARREST',
    pickupAddress: 'Anna Salai, T. Nagar',
    startedAt: Date.now(),
  },
  phase: DispatchPhase.EN_ROUTE_PATIENT,
  corridorActive: false,
  pickupConfirmed: false,
  allocation: null,
  setDispatch: (d) => set({ dispatch: d, activeDispatchId: d.id }),
  setPhase: (p) => set({ phase: p }),
  setCorridorActive: (a) => set({ corridorActive: a }),
  setPickupConfirmed: (c) => set({ pickupConfirmed: c }),
  setAllocation: (a) => set({ allocation: a }),
}));

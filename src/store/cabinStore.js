import { create } from 'zustand';

export const useCabinStore = create((set) => ({
  selectedCabinId: null,
  selectedCabinName: '',
  setSelectedCabin: (id, name) => set({ selectedCabinId: id, selectedCabinName: name }),
  clearSelectedCabin: () => set({ selectedCabinId: null, selectedCabinName: '' }),
}));

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type FilterState = {
  nameFilter: string;
  categoryFilter: string;
  priceMinFilter: string;
  priceMaxFilter: string;
  stockMinFilter: string;
  stockMaxFilter: string;
  dateStartFilter: string;
  dateEndFilter: string;
};

type FilterStore = {
  filters: FilterState;
  setFilter: (key: keyof FilterState, value: string) => void;
  resetFilters: () => void;
};

const initialFilters: FilterState = {
  nameFilter: '',
  categoryFilter: '',
  priceMinFilter: '',
  priceMaxFilter: '',
  stockMinFilter: '',
  stockMaxFilter: '',
  dateStartFilter: '',
  dateEndFilter: '',
};

export const useFilterStore = create<FilterStore>()(
  persist(
    (set) => ({
      filters: initialFilters,
      setFilter: (key, value) =>
        set((state) => ({
          filters: { ...state.filters, [key]: value },
        })),
      resetFilters: () => set({ filters: initialFilters }),
    }),
    {
      name: 'product-filters',
    }
  )
);

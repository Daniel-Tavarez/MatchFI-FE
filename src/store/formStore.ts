import { create } from 'zustand';

export type ProductType =
  | 'prestamo-personal'
  | 'credito-hipotecario'
  | 'tarjeta-credito'
  | 'linea-comercial'
  | null;

export type IncomeRange =
  | 'menos-1500'
  | '1500-3000'
  | '3000-6000'
  | '6000-12000'
  | 'mas-12000'
  | '';

export type EmploymentStatus = 'asalariado' | 'independiente' | 'pensionado' | '';

interface FormState {
  currentStep: 1 | 2 | 3;
  productType: ProductType;
  incomeRange: IncomeRange;
  debtRatio: string;
  employmentStatus: EmploymentStatus;
  fullName: string;
  email: string;

  setProduct: (product: ProductType) => void;
  setIncomeRange: (range: IncomeRange) => void;
  setDebtRatio: (ratio: string) => void;
  setEmploymentStatus: (status: EmploymentStatus) => void;
  setFullName: (name: string) => void;
  setEmail: (email: string) => void;
  nextStep: () => void;
  prevStep: () => void;
  reset: () => void;
}

const initialState = {
  currentStep: 1 as const,
  productType: null as ProductType,
  incomeRange: '' as IncomeRange,
  debtRatio: '',
  employmentStatus: '' as EmploymentStatus,
  fullName: '',
  email: '',
};

export const useFormStore = create<FormState>((set) => ({
  ...initialState,

  setProduct: (productType) => set({ productType }),
  setIncomeRange: (incomeRange) => set({ incomeRange }),
  setDebtRatio: (debtRatio) => set({ debtRatio }),
  setEmploymentStatus: (employmentStatus) => set({ employmentStatus }),
  setFullName: (fullName) => set({ fullName }),
  setEmail: (email) => set({ email }),

  nextStep: () =>
    set((s) => ({
      currentStep: Math.min(s.currentStep + 1, 3) as 1 | 2 | 3,
    })),

  prevStep: () =>
    set((s) => ({
      currentStep: Math.max(s.currentStep - 1, 1) as 1 | 2 | 3,
    })),

  reset: () => set(initialState),
}));

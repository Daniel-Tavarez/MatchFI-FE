import { create } from 'zustand';

// ── Step 1: Basic Information ─────────────────────────────────────
interface BasicInfo {
  name: string;
  lastName: string;
  email: string;
  phoneNumber: string;
  country: string;
  citySector: string;
  clientType: 'individual' | 'enterprise' | '';
}

// ── Step 2: Requested Product ─────────────────────────────────────
interface RequestedProduct {
  financialProductType: string;
  loanAmount: string;
  desiredTerm: string;
  urgency: string;
}

// ── Step 3: Financial Capacity ────────────────────────────────────
interface FinancialCapacity {
  monthlyIncome: string;
  sourceIncome: string;
  employmentLength: string;
  debtLevel: string;
  creditHistory: string;
}

// ── Step 4: Conditions ────────────────────────────────────────────
interface Conditions {
  minimumRate: string;
  maximumRate: string;
  maxMonthlyInstallment: string;
  flexibilityTerms: string;
}

// ── Step 5: Intentions ────────────────────────────────────────────
interface Intentions {
  bankConnections: string;
  availableDocuments: string;
  authorizeBankContact: boolean;
  timeToDecide: string;
}

interface FormState {
  userId: string | null;
  finalScore: number | null;

  basicInfo: BasicInfo;
  requestedProduct: RequestedProduct;
  financialCapacity: FinancialCapacity;
  conditions: Conditions;
  intentions: Intentions;

  setUserId: (id: string) => void;
  setFinalScore: (score: number | null) => void;
  setBasicInfo: (data: Partial<BasicInfo>) => void;
  setRequestedProduct: (data: Partial<RequestedProduct>) => void;
  setFinancialCapacity: (data: Partial<FinancialCapacity>) => void;
  setConditions: (data: Partial<Conditions>) => void;
  setIntentions: (data: Partial<Intentions>) => void;
  reset: () => void;
}

const initialBasicInfo: BasicInfo = {
  name: '',
  lastName: '',
  email: '',
  phoneNumber: '',
  country: '',
  citySector: '',
  clientType: '',
};

const initialRequestedProduct: RequestedProduct = {
  financialProductType: '',
  loanAmount: '',
  desiredTerm: '',
  urgency: '',
};

const initialFinancialCapacity: FinancialCapacity = {
  monthlyIncome: '',
  sourceIncome: '',
  employmentLength: '',
  debtLevel: '',
  creditHistory: '',
};

const initialConditions: Conditions = {
  minimumRate: '',
  maximumRate: '',
  maxMonthlyInstallment: '',
  flexibilityTerms: '',
};

const initialIntentions: Intentions = {
  bankConnections: '',
  availableDocuments: '',
  authorizeBankContact: true,
  timeToDecide: '',
};

export const useFormStore = create<FormState>((set) => ({
  userId: null,
  finalScore: null,

  basicInfo: initialBasicInfo,
  requestedProduct: initialRequestedProduct,
  financialCapacity: initialFinancialCapacity,
  conditions: initialConditions,
  intentions: initialIntentions,

  setUserId: (userId) => set({ userId }),
  setFinalScore: (finalScore) => set({ finalScore }),
  setBasicInfo: (data) => set((s) => ({ basicInfo: { ...s.basicInfo, ...data } })),
  setRequestedProduct: (data) => set((s) => ({ requestedProduct: { ...s.requestedProduct, ...data } })),
  setFinancialCapacity: (data) => set((s) => ({ financialCapacity: { ...s.financialCapacity, ...data } })),
  setConditions: (data) => set((s) => ({ conditions: { ...s.conditions, ...data } })),
  setIntentions: (data) => set((s) => ({ intentions: { ...s.intentions, ...data } })),
  reset: () =>
    set({
      userId: null,
      finalScore: null,
      basicInfo: initialBasicInfo,
      requestedProduct: initialRequestedProduct,
      financialCapacity: initialFinancialCapacity,
      conditions: initialConditions,
      intentions: initialIntentions,
    }),
}));

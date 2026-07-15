// ─────────────────────────────────────────────────────────────────
// Espejo exacto de los enums del backend (MatchFi.Domain.Enums).
// El API (Newtonsoft.Json) serializa/deserializa enums como ENTEROS,
// por lo que el frontend debe enviar el valor numérico correspondiente.
// Los labels usan las mismas descripciones ([Description]) del backend.
// ─────────────────────────────────────────────────────────────────

export interface EnumOption {
  value: string; // valor entero del enum, como string (para <Dropdown/>)
  label: string;
}

// ProductType → RequestedProduct.FinancialProductType
export const ProductType = {
  PersonalLoan: 0,
  Refinancing: 1,
  CreditCard: 2,
  BankAccount: 3,
  GeneralInquiry: 4,
  ExploringOptions: 5,
} as const;

export const productTypeOptions: EnumOption[] = [
  { value: '0', label: 'Préstamo Personal' },
  { value: '1', label: 'Refinanciamiento' },
  { value: '2', label: 'Tarjeta de Crédito' },
  { value: '3', label: 'Cuenta Bancaria' },
  { value: '4', label: 'Consulta General' },
  { value: '5', label: 'Solo Explorando Opciones' },
];

// UrgencyLevel → RequestedProduct.Urgency
export const UrgencyLevel = {
  Immediate: 0,
  ThisWeek: 1,
  ThisMonth: 2,
  OneToThreeMonths: 3,
  OnlyResearching: 4,
  NoUrgency: 5,
} as const;

export const urgencyOptions: EnumOption[] = [
  { value: '0', label: 'Inmediata' },
  { value: '1', label: 'Esta Semana' },
  { value: '2', label: 'Este Mes' },
  { value: '3', label: '1-3 Meses' },
  { value: '4', label: 'Solo Investigando' },
  { value: '5', label: 'Sin Urgencia' },
];

// IncomeSourceType → FinancialCapacity.SourceIncome
export const IncomeSourceType = {
  FixedEmployee: 0,
  StableIndependent: 1,
  Contractor: 2,
  IrregularFreelance: 3,
  Unemployed: 4,
} as const;

export const sourceIncomeOptions: EnumOption[] = [
  { value: '0', label: 'Empleado Fijo' },
  { value: '1', label: 'Independiente Estable' },
  { value: '2', label: 'Contratista' },
  { value: '3', label: 'Freelance Irregular' },
  { value: '4', label: 'Sin Empleo' },
];

// EmploymentDuration → FinancialCapacity.EmploymentLength
export const EmploymentDuration = {
  TwoOrMoreYears: 0,
  OneToTwoYears: 1,
  SixToTwelveMonths: 2,
  LessThanSixMonths: 3,
  Unemployed: 4,
} as const;

export const employmentLengthOptions: EnumOption[] = [
  { value: '0', label: '2+ Años' },
  { value: '1', label: '1-2 Años' },
  { value: '2', label: '6-12 Meses' },
  { value: '3', label: 'Menos de 6 Meses' },
  { value: '4', label: 'Sin Empleo' },
];

// DebtLevelStatus → FinancialCapacity.DebtLevel
export const DebtLevelStatus = {
  Low: 0,
  Medium: 1,
  High: 2,
} as const;

export const debtLevelOptions: EnumOption[] = [
  { value: '0', label: 'Bajo' },
  { value: '1', label: 'Medio' },
  { value: '2', label: 'Alto' },
];

// CreditHistoryStatus → FinancialCapacity.CreditHistory
export const CreditHistoryStatus = {
  Excellent: 0,
  Good: 1,
  Fair: 2,
  Poor: 3,
  Unknown: 4,
} as const;

export const creditHistoryOptions: EnumOption[] = [
  { value: '0', label: 'Excelente' },
  { value: '1', label: 'Bueno' },
  { value: '2', label: 'Regular' },
  { value: '3', label: 'Malo' },
  { value: '4', label: 'No Sabe' },
];

// RateToleranceLevel → Condition.FlexibilityTerms
export const RateToleranceLevel = {
  Flexible: 0,
  Moderate: 1,
  VeryStrict: 2,
} as const;

export const flexibilityOptions: EnumOption[] = [
  { value: '0', label: 'Flexible — 15% hasta 20%' },
  { value: '1', label: 'Moderada — 10% hasta 14.9%' },
  { value: '2', label: 'Muy Estricta — Menor a 9.9%' },
];

// BankConnectionStatus → Intention.BankConnections
export const BankConnectionStatus = {
  Yes: 0,
  Maybe: 1,
  No: 2,
} as const;

export const bankConnectionsOptions: EnumOption[] = [
  { value: '0', label: 'Sí' },
  { value: '1', label: 'Tal Vez' },
  { value: '2', label: 'No' },
];

// DocumentationLevel → Intention.AvailableDocuments
export const DocumentationLevel = {
  Complete: 0,
  Substantial: 1,
  Partial: 2,
  Minimal: 3,
} as const;

export const availableDocumentsOptions: EnumOption[] = [
  { value: '0', label: '90-100% (Completos)' },
  { value: '1', label: '70-89% (Sustanciales)' },
  { value: '2', label: '50-69% (Parciales)' },
  { value: '3', label: 'Menos de 50% (Mínimos)' },
];

// TimeToDecideEnum → Intention.TimeToDecide
export const TimeToDecideEnum = {
  TwentyFourHours: 0,
  OneWeek: 1,
  TwoToFourWeeks: 2,
  OneToThreeMonths: 3,
  MoreThanThreeMonths: 4,
} as const;

export const timeToDecideOptions: EnumOption[] = [
  { value: '0', label: '24 Horas' },
  { value: '1', label: '1 Semana' },
  { value: '2', label: '2-4 Semanas' },
  { value: '3', label: '1-3 Meses' },
  { value: '4', label: 'Más de 3 Meses' },
];

// Rangos de ingreso mensual (RD$). Se envía un valor representativo (decimal)
// que el backend usa contra sus umbrales de scoring (30k / 70k / 150k).
export const monthlyIncomeOptions: EnumOption[] = [
  { value: '25000', label: 'Menos de RD$30,000' },
  { value: '50000', label: 'RD$30,000 – RD$70,000' },
  { value: '90000', label: 'RD$70,000 – RD$150,000' },
  { value: '180000', label: 'Más de RD$150,000' },
];

/** Convierte el valor de un <Dropdown/> (string) al entero de enum que espera el API. */
export const toEnum = (value: string): number | undefined =>
  value === '' || value == null ? undefined : Number(value);

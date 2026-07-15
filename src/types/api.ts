// ─────────────────────────────────────────────────────────────────
// Contratos del API (MatchFi.API). Los nombres de propiedad son
// PascalCase para coincidir con la serialización de Newtonsoft.Json.
// Los campos de enum viajan como ENTEROS (ver src/constants/enums.ts).
// ─────────────────────────────────────────────────────────────────

// ── Auth ─────────────────────────────────────────────────────────
export interface LoginRequest {
  Email: string;
  Password: string;
}

export interface LoginResponse {
  Id: string;
  Created: string;
  Modified?: string;
  Last_login?: string;
  Token: string;
  IsActive: boolean;
}

// ── User ─────────────────────────────────────────────────────────
export interface CreateUser {
  Name: string;
  LastName: string;
  Email: string;
  Password?: string;
  PhoneNumber?: string;
  Country?: string;
  CitySector?: string;
  Role: 0 | 1; // 0 = Normal, 1 = Admin
  IsActive: boolean;
}

export interface UpdateUser {
  Name: string;
  Email: string;
}

export interface GetUser {
  Id: string;
  Name: string;
  Email: string;
  Password: string;
  PhoneNumber?: string;
  Country?: string;
  CitySector?: string;
  Created: string;
  Updated?: string;
  LastLogin?: string;
  Role: 0 | 1;
  IsActive: boolean;
}

// ── RequestedProduct ─────────────────────────────────────────────
export interface CreateRequestedProduct {
  UserId: string;
  FinancialProductType?: number;
  LoanAmount?: number;
  DesiredTerm?: number;
  Urgency?: number;
}

export interface GetRequestedProduct {
  Id: string;
  UserId?: string;
  FinancialProductType?: number;
  LoanAmount?: number;
  DesiredTerm?: number;
  Urgency?: number;
  Created: string;
  Updated?: string;
}

// ── FinancialCapacity ─────────────────────────────────────────────
export interface CreateFinancialCapacity {
  UserId: string;
  MonthlyIncome?: number;
  SourceIncome?: number;
  EmploymentLength?: number;
  DebtLevel?: number;
  CreditHistory?: number;
}

export interface GetFinancialCapacity {
  Id: string;
  UserId?: string;
  MonthlyIncome?: number;
  SourceIncome?: number;
  EmploymentLength?: number;
  DebtLevel?: number;
  CreditHistory?: number;
  Created: string;
  Updated?: string;
}

// ── Condition ─────────────────────────────────────────────────────
export interface CreateCondition {
  UserId: string;
  MinimumRate?: number;
  MaximumRate?: number;
  MaxMonthlyInstallment?: number;
  FlexibilityTerms?: number;
}

export interface GetCondition {
  Id: string;
  UserId?: string;
  MinimumRate?: number;
  MaximumRate?: number;
  MaxMonthlyInstallment?: number;
  FlexibilityTerms?: number;
  Created: string;
  Updated?: string;
}

// ── Intention ─────────────────────────────────────────────────────
export interface CreateIntention {
  UserId: string;
  BankConnections?: number;
  AvailableDocuments?: number;
  AuthorizeBankContact?: boolean;
  TimeToDecide?: number;
}

export interface GetIntention {
  Id: string;
  UserId?: string;
  BankConnections?: number;
  AvailableDocuments?: number;
  AuthorizeBankContact?: boolean;
  TimeToDecide?: number;
  Created: string;
  Updated?: string;
}

// ── SmartScore ────────────────────────────────────────────────────
export interface GetSmartScoreFinalScore {
  Id: string;
  UserId: string;
  FinalScore?: number;
  Created: string;
  Updated?: string;
}

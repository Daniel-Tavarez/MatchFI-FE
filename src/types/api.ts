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
  FinancialProductType?: string;
  LoanAmount?: number;
  DesiredTerm?: number;
  Urgency?: string;
}

export interface GetRequestedProduct {
  Id: string;
  UserId?: string;
  FinancialProductType?: string;
  LoanAmount?: number;
  DesiredTerm?: number;
  Urgency?: string;
  Created: string;
  Updated?: string;
}

// ── FinancialCapacity ─────────────────────────────────────────────
export interface CreateFinancialCapacity {
  UserId: string;
  MonthlyIncome?: number;
  SourceIncome?: string;
  EmploymentLength?: string;
  DebtLevel?: string;
  CreditHistory?: string;
}

export interface GetFinancialCapacity {
  Id: string;
  UserId?: string;
  MonthlyIncome?: number;
  SourceIncome?: string;
  EmploymentLength?: string;
  DebtLevel?: string;
  CreditHistory?: string;
  Created: string;
  Updated?: string;
}

// ── Condition ─────────────────────────────────────────────────────
export interface CreateCondition {
  UserId: string;
  MinimumRate?: number;
  MaximumRate?: number;
  MaxMonthlyInstallment?: number;
  FlexibilityTerms?: string;
}

export interface GetCondition {
  Id: string;
  UserId?: string;
  MinimumRate?: number;
  MaximumRate?: number;
  MaxMonthlyInstallment?: number;
  FlexibilityTerms?: string;
  Created: string;
  Updated?: string;
}

// ── Intention ─────────────────────────────────────────────────────
export interface CreateIntention {
  UserId: string;
  BankConnections?: string;
  AvailableDocuments?: string;
  AuthorizeBankContact?: boolean;
  TimeToDecide?: string;
}

export interface GetIntention {
  Id: string;
  UserId?: string;
  BankConnections?: string;
  AvailableDocuments?: string;
  AuthorizeBankContact?: boolean;
  TimeToDecide?: string;
  Created: string;
  Updated?: string;
}

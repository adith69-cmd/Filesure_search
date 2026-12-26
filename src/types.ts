// src/types.ts
export type CompanyStatus =
  | 'Active'
  | 'Strike Off'
  | 'Amalgamated'
  | 'Under Liquidation'
  | 'Unknown'
  | string;

export interface RawCompany {
  company_number: string;
  name: string;
  old_name?: string | null;
  state?: string | null;
  incorporated?: string | null;
  status?: string | null;
  paid_up_capital_inr?: number | string | null;
}

export interface Company {
  id: string;                 // normalized company number, unique key
  companyNumber: string;      // display CIN/LLPIN, uppercase no spaces/hyphens
  companyNumberNorm: string;  // same as companyNumber, search-safe
  name: string;
  nameNorm: string;
  oldNames: string[];
  oldNameNorm: string;
  state: string;
  status: CompanyStatus;
  incorporated: string | null;
  paidUpCapitalInr: number | null;
}

export interface SearchFilters {
  state: string;
  status: string;
}

export type MatchReason =
  | 'number-exact'
  | 'number-prefix'
  | 'number-substring'
  | 'name-exact'
  | 'old-exact'
  | 'name-prefix'
  | 'old-prefix'
  | 'fuzzy'
  | 'filter';

export interface SearchResult {
  company: Company;
  score: number;
  reason: MatchReason;
}
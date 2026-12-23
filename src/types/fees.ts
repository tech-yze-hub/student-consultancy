import type { CurrencyCode } from "./common";

export type FeeStatus = "estimate" | "confirmed";

export interface FeeItem {
  id: string;
  label: string;
  amount: number;
  status: FeeStatus;
}

export interface OptionalExpense extends FeeItem {
  frequency: "one-time" | "annual";
}

export interface Scholarship {
  id: string;
  name: string;
  type: "percent" | "fixed";
  /** Percent of tuition (0-100) or a fixed amount per academic year. */
  value: number;
  renewable: boolean;
  conditions: string;
}

export interface FeeStructure {
  currency: CurrencyCode;
  academicYear: string;
  lastUpdated: string;
  tuitionPerYear: number;
  oneTime: {
    application: FeeItem;
    registration: FeeItem;
    visaDocuments: FeeItem;
    consultancy: FeeItem;
  };
  annual: FeeItem[];
  /** `living` never includes accommodation. */
  monthly: { accommodation: number; living: number };
  optional: OptionalExpense[];
}

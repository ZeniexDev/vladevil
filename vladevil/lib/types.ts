export type RoutePath = "standard" | "via_monero";

export interface RouteLeg {
  id: string;
  amount: number;
  percentage: number;
  destination: string;
  status: "pending" | "ready" | "executed" | "failed";
  via?: string;
}

export interface RoutePlan {
  id: string;
  total: number;
  path: RoutePath;
  legs: RouteLeg[];
  createdAt: string;
  note?: string;
}

export interface AuditEntry {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
}

export interface AllowlistedWallet {
  address: string;
  label: string;
  chain: string;
}

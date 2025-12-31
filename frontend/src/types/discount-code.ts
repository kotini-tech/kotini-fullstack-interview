// TODO: Complete these type definitions to match the backend entity
export interface DiscountCode {
  id: string;
  code: string;
  discountPercent: number;
  expiresAt: string; // ISO date string
  maxUsage: number;
  currentUsage: number;
  createdAt: string; // ISO date string
}

export interface CreateDiscountCodeInput {
  code: string;
  discountPercent: number;
  expiresAt: string;
  maxUsage: number;
}

export interface ValidateDiscountCodeResponse {
  valid: boolean;
  message?: string;
}


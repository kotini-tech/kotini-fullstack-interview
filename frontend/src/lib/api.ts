// TODO: Add proper return types for all functions
import type { CreateDiscountCodeInput } from '@/types/discount-code';

const API_BASE_URL = 'http://localhost:3001';

export async function getDiscountCodes() {
  const response = await fetch(`${API_BASE_URL}/discount-codes`);
  if (!response.ok) {
    throw new Error('Failed to fetch discount codes');
  }
  // TODO: Add proper return type
  return response.json();
}

export async function createDiscountCode(input: CreateDiscountCodeInput) {
  const response = await fetch(`${API_BASE_URL}/discount-codes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(input),
  });
  if (!response.ok) {
    throw new Error('Failed to create discount code');
  }
  // TODO: Add proper return type
  return response.json();
}

export async function validateDiscountCode(code: string) {
  const response = await fetch(`${API_BASE_URL}/discount-codes/validate`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ code }),
  });
  if (!response.ok) {
    throw new Error('Failed to validate discount code');
  }
  // TODO: Add proper return type
  return response.json();
}

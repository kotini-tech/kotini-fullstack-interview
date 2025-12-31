'use client';

import { useState } from 'react';
import { createDiscountCode } from '@/lib/api';
import type { CreateDiscountCodeInput } from '@/types/discount-code';

interface DiscountCodeFormProps {
  onCodeCreated: () => void;
}

// TODO: Refactor this component to use proper composition
// Extract form fields into smaller, reusable components (e.g., TextInput, NumberInput, DateInput)
// Each field component should handle its own validation state
export function DiscountCodeForm({ onCodeCreated }: DiscountCodeFormProps) {
  const [formData, setFormData] = useState<CreateDiscountCodeInput>({
    code: '',
    discountPercent: 0,
    expiresAt: '',
    maxUsage: 0,
  });
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    try {
      await createDiscountCode(formData);
      setFormData({
        code: '',
        discountPercent: 0,
        expiresAt: '',
        maxUsage: 0,
      });
      onCodeCreated();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to create discount code',
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{
        marginBottom: '2rem',
        padding: '1rem',
        border: '1px solid #ccc',
        borderRadius: '4px',
      }}
    >
      <h2>Create Discount Code</h2>
      {error && (
        <div style={{ color: 'red', marginBottom: '1rem' }}>{error}</div>
      )}

      <div style={{ marginBottom: '1rem' }}>
        <label>
          Code:
          <input
            type="text"
            value={formData.code}
            onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            required
            style={{ marginLeft: '0.5rem', padding: '0.5rem' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>
          Discount Percent:
          <input
            type="number"
            min="0"
            max="100"
            value={formData.discountPercent}
            onChange={(e) =>
              setFormData({
                ...formData,
                discountPercent: Number(e.target.value),
              })
            }
            required
            style={{ marginLeft: '0.5rem', padding: '0.5rem' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>
          Expires At:
          <input
            type="datetime-local"
            value={formData.expiresAt}
            onChange={(e) =>
              setFormData({ ...formData, expiresAt: e.target.value })
            }
            required
            style={{ marginLeft: '0.5rem', padding: '0.5rem' }}
          />
        </label>
      </div>

      <div style={{ marginBottom: '1rem' }}>
        <label>
          Max Usage:
          <input
            type="number"
            min="1"
            value={formData.maxUsage}
            onChange={(e) =>
              setFormData({ ...formData, maxUsage: Number(e.target.value) })
            }
            required
            style={{ marginLeft: '0.5rem', padding: '0.5rem' }}
          />
        </label>
      </div>

      <button
        type="submit"
        disabled={submitting}
        style={{ padding: '0.5rem 1rem' }}
      >
        {submitting ? 'Creating...' : 'Create Discount Code'}
      </button>
    </form>
  );
}

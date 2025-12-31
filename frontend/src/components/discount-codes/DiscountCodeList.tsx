'use client';

import { DiscountCode } from '@/types/discount-code';

interface DiscountCodeListProps {
  codes: DiscountCode[];
}

// TODO: Create DiscountCodeItem component to display individual codes
// The item component should handle its own display logic and validation UI
export function DiscountCodeList({ codes }: DiscountCodeListProps) {
  if (codes.length === 0) {
    return <p>No discount codes found. Create one above!</p>;
  }

  return (
    <div>
      <h2>Discount Codes</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {codes.map((code) => (
          <li
            key={code.id}
            style={{
              marginBottom: '1rem',
              padding: '1rem',
              border: '1px solid #ccc',
              borderRadius: '4px',
            }}
          >
            {/* TODO: Extract this into a DiscountCodeItem component */}
            <div>
              <strong>Code:</strong> {code.code}
            </div>
            <div>
              <strong>Discount:</strong> {code.discountPercent}%
            </div>
            <div>
              <strong>Expires:</strong>{' '}
              {new Date(code.expiresAt).toLocaleString()}
            </div>
            <div>
              <strong>Usage:</strong> {code.currentUsage} / {code.maxUsage}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

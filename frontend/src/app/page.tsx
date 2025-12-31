'use client';

import { useEffect, useState } from 'react';
import { DiscountCodeForm } from '@/components/discount-codes/DiscountCodeForm';
import { DiscountCodeList } from '@/components/discount-codes/DiscountCodeList';
import { getDiscountCodes } from '@/lib/api';
import type { DiscountCode } from '@/types/discount-code';

export default function Home() {
  // TODO: Consider if this state should be managed here or in a separate container component
  const [codes, setCodes] = useState<DiscountCode[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCodes();
  }, []);

  const loadCodes = async () => {
    try {
      setLoading(true);
      const data = await getDiscountCodes();
      setCodes(data);
    } catch (error) {
      console.error('Failed to load discount codes:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCodeCreated = () => {
    loadCodes();
  };

  return (
    <main style={{ padding: '2rem', maxWidth: '1200px', margin: '0 auto' }}>
      <h1>Discount Code Management</h1>
      <DiscountCodeForm onCodeCreated={handleCodeCreated} />
      {loading ? <p>Loading...</p> : <DiscountCodeList codes={codes} />}
    </main>
  );
}

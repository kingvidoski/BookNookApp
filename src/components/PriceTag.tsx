import React, { memo } from 'react';
import { Text } from '@/theme/FontText';
import { formatPrice } from '@/utils/format';

type PriceTagProps = {
  amount: number;
  currency?: 'NGN' | 'USD';
  className?: string;
  testID?: string;
};

function PriceTagComponent({
  amount,
  currency = 'NGN',
  className = 'text-base font-semibold text-slate-900',
  testID = 'price-tag',
}: PriceTagProps) {
  return (
    <Text testID={testID} className={className}>
      {formatPrice(amount, currency)}
    </Text>
  );
}

export const PriceTag = memo(PriceTagComponent);

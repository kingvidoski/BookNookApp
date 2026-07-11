import React from 'react';
import { render, screen } from '@testing-library/react-native';
import { PriceTag } from '@/components/PriceTag';

describe('PriceTag', () => {
  it('formats NGN prices for display', async () => {
    await render(<PriceTag amount={4500} currency="NGN" />);

    expect(screen.getByTestId('price-tag')).toHaveTextContent(/4,?500\.00|₦4/);
  });

  it('formats USD prices for display', async () => {
    await render(<PriceTag amount={19.5} currency="USD" />);

    expect(screen.getByTestId('price-tag')).toHaveTextContent(/\$19\.50|19\.50/);
  });
});

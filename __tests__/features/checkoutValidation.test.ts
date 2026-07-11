import { canSubmitCheckout, isValidEmail } from '@/features/checkout/validation';

describe('checkout validation', () => {
  it('validates email addresses', () => {
    expect(isValidEmail('ada@example.com')).toBe(true);
    expect(isValidEmail('not-an-email')).toBe(false);
  });

  it('requires name, email, items, and idle submit state', () => {
    expect(
      canSubmitCheckout({
        customerName: 'Ada',
        email: 'ada@example.com',
        itemCount: 1,
        submitting: false,
      }),
    ).toBe(true);

    expect(
      canSubmitCheckout({
        customerName: 'A',
        email: 'ada@example.com',
        itemCount: 1,
        submitting: false,
      }),
    ).toBe(false);

    expect(
      canSubmitCheckout({
        customerName: 'Ada',
        email: 'ada@example.com',
        itemCount: 0,
        submitting: false,
      }),
    ).toBe(false);

    expect(
      canSubmitCheckout({
        customerName: 'Ada',
        email: 'ada@example.com',
        itemCount: 1,
        submitting: true,
      }),
    ).toBe(false);
  });
});

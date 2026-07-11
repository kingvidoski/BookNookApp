export function isValidEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());
}

export function canSubmitCheckout(input: {
  customerName: string;
  email: string;
  itemCount: number;
  submitting: boolean;
}): boolean {
  return (
    input.itemCount > 0 &&
    input.customerName.trim().length > 1 &&
    isValidEmail(input.email) &&
    !input.submitting
  );
}

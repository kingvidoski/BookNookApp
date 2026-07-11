export function formatPrice(amount: number, currency: 'NGN' | 'USD' = 'NGN'): string {
  return new Intl.NumberFormat(currency === 'NGN' ? 'en-NG' : 'en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(amount);
}

export function delay(ms: number): Promise<void> {
  return new Promise(resolve => {
    setTimeout(resolve, ms);
  });
}

export function clampQuantity(value: number, max = 99): number {
  if (Number.isNaN(value) || value < 1) {
    return 1;
  }

  return Math.min(Math.floor(value), max);
}

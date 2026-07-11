import type { Vendor } from '@/features/home/data/vendors';
import { vendorsFixture } from '@/features/home/data/vendors';

export function getVendorForBook(bookId: string): Vendor {
  let hash = 0;
  for (let i = 0; i < bookId.length; i += 1) {
    hash = (hash * 31 + bookId.charCodeAt(i)) >>> 0;
  }
  return vendorsFixture[hash % vendorsFixture.length];
}

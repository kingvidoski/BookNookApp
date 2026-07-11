const BOOK_COVER_PHOTOS = [
  'photo-1544947950-fa07a98d237f',
  'photo-1495446815901-a7297e633e8d',
  'photo-1589998059171-988d887df646',
  'photo-1543002588-bfa74002ed7e',
  'photo-1481627834876-b7833e8f5570',
  'photo-1456513080510-7bf3a84b82f8',
  'photo-1497633762265-9d179a990aa6',
  'photo-1491841550275-ad7854e35ca6',
  'photo-1516979187457-637abb4f9353',
  'photo-1526243741027-444d633d7365',
  'photo-1507842217343-583bb7270b66',
  'photo-1457369804613-52c61a468e7d',
  'photo-1524578271613-d550eacf6090',
  'photo-1544716278-ca5e3f4abd8c',
  'photo-1535905557558-afc4877a26fc',
  'photo-1541963463532-d68292c34b19',
] as const;

const PROMO_PHOTO = 'photo-1521587760476-6c12a4b040da';

const PORTRAIT_PHOTOS = [
  'photo-1494790108377-be9c29b29330',
  'photo-1507003211169-0a1dd7228f2d',
  'photo-1438761681033-6461ffad8d80',
  'photo-1472099645785-5658abf4ff4e',
  'photo-1534528741775-53994a69daeb',
  'photo-1500648767791-00dcc994a43e',
] as const;

function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i += 1) {
    hash = (hash << 5) - hash + value.charCodeAt(i);
    hash |= 0;
  }
  return Math.abs(hash);
}

function unsplashUrl(photoId: string, width: number, height: number, quality = 80): string {
  return `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=${width}&h=${height}&q=${quality}`;
}

export function getBookCoverImageUrl(
  bookId: string,
  width: number,
  height: number,
  quality = 80,
): string {
  const photo = BOOK_COVER_PHOTOS[hashString(bookId) % BOOK_COVER_PHOTOS.length];
  return unsplashUrl(photo, width, height, quality);
}

export function getBookCoverThumbnailUrl(bookId: string): string {
  return getBookCoverImageUrl(bookId, 32, 48, 20);
}

export function getPortraitImageUrl(
  seed: string,
  width: number,
  height: number,
  quality = 80,
): string {
  const photo = PORTRAIT_PHOTOS[hashString(seed) % PORTRAIT_PHOTOS.length];
  return unsplashUrl(photo, width, height, quality);
}

export function getPortraitThumbnailUrl(seed: string): string {
  return getPortraitImageUrl(seed, 40, 40, 20);
}

export function getPromoBannerImageUrl(width: number, height: number, quality = 80): string {
  return unsplashUrl(PROMO_PHOTO, width, height, quality);
}

export function getPromoBannerThumbnailUrl(): string {
  return getPromoBannerImageUrl(40, 24, 20);
}

export function toThumbnailUrl(uri: string): string {
  if (uri.includes('images.unsplash.com')) {
    const [base] = uri.split('&w=');
    return `${base}&w=32&h=48&q=20`;
  }
  return uri;
}

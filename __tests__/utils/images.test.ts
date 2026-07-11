import { getBookCoverImageUrl, getBookCoverThumbnailUrl, toThumbnailUrl } from '@/utils/images';

describe('image helpers', () => {
  it('returns deterministic book cover urls for the same id', () => {
    const first = getBookCoverImageUrl('book-1', 158, 214);
    const second = getBookCoverImageUrl('book-1', 158, 214);

    expect(first).toBe(second);
    expect(first).toContain('images.unsplash.com');
  });

  it('builds a smaller thumbnail url', () => {
    const full = getBookCoverImageUrl('book-2', 158, 214);
    const thumb = toThumbnailUrl(full);

    expect(thumb).toContain('w=32');
    expect(thumb).toContain('q=20');
    expect(getBookCoverThumbnailUrl('book-2')).toContain('w=32');
  });
});

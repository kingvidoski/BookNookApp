import type { Book } from '@/types';
import { getBookCoverImageUrl } from '@/utils/images';

const genres = [
  'Fiction',
  'Business',
  'Technology',
  'Self-Help',
  'History',
  'Romance',
  'Mystery',
  'Science',
] as const;

const coverPalette = [
  '#1D4ED8',
  '#7C3AED',
  '#BE123C',
  '#0F766E',
  '#C2410C',
  '#334155',
  '#0369A1',
  '#A16207',
];

const titles = [
  'The Quiet Bookstore',
  'Margins of Tomorrow',
  'Lagos After Rain',
  'Atomic Habits for Founders',
  'Designing Reliable Apps',
  'The Inventory Paradox',
  'Letters from the Shelf',
  'Checkout at Midnight',
  'Paper Trails',
  'The Soft Launch',
  'Blue Ink Economics',
  'Stories We Keep',
  'The Merchant Algorithm',
  'Secondhand Sundays',
  'A Cart Full of Stars',
  'Reading Room Rules',
  'The Last First Edition',
  'Between the Covers',
  'Market Day Mysteries',
  'The Productive Page',
  'Ship It Gently',
  'Customer Whisperer',
  'The Growth Ledger',
  'Night Shift Novels',
  'Catalog of Dreams',
  'The Pricing Compass',
  'Return Policy Romance',
  'Warehouse Whispers',
  'The Loyalty Loop',
  'Spine and Signal',
  'Open Source Odyssey',
  'The Retail Compass',
  'Pages and Payments',
  'The Search Index',
  'Bookmark Economics',
  'The Review Score',
  'Shelf Life Strategy',
  'The Bundle Effect',
  'Cashflow Chronicles',
  'The Delivery Window',
  'Native Wind Tales',
  'State of the Cart',
  'Async Adventures',
  'The Memoized Mind',
  'Pagination Park',
  'Error Boundary',
  'The Loading Spinner',
  'Success Path',
];

const authors = [
  'Ada Okonkwo',
  'Chidi Mensah',
  'Amaka Bello',
  'Tunde Adebayo',
  'Ngozi Eze',
  'Ifeanyi Cole',
  'Zainab Yusuf',
  'Kemi Adewale',
  'Samuel Okoro',
  'Fatima Hassan',
];

function buildReviews(bookIndex: number): Book['reviews'] {
  const reviewCount = (bookIndex % 3) + 1;

  return Array.from({ length: reviewCount }, (_, reviewIndex) => ({
    id: `review-${bookIndex + 1}-${reviewIndex + 1}`,
    author: authors[(bookIndex + reviewIndex) % authors.length],
    rating: 3 + ((bookIndex + reviewIndex) % 3),
    comment:
      reviewIndex % 2 === 0
        ? 'A thoughtful read with practical takeaways for everyday decisions.'
        : 'Engaging pacing and clear ideas. Worth keeping on the shelf.',
    createdAt: new Date(Date.UTC(2025, bookIndex % 12, (reviewIndex + 1) * 3)).toISOString(),
  }));
}

export const booksFixture: Book[] = titles.map((title, index) => {
  const priceBase = 3500 + (index % 12) * 750;
  const genre = genres[index % genres.length];

  return {
    id: `book-${index + 1}`,
    title,
    author: authors[index % authors.length],
    description: `${title} explores ${genre.toLowerCase()} themes through vivid storytelling and practical insight. Ideal for readers who enjoy clear prose, memorable characters, and ideas that travel well beyond the final page.`,
    price: priceBase,
    currency: 'NGN',
    coverColor: coverPalette[index % coverPalette.length],
    coverImageUrl: getBookCoverImageUrl(
      `book-${index + 1}`,
      index % 2 === 0 ? 158 : 127,
      index % 2 === 0 ? 214 : 198,
    ),
    genre,
    stock: 5 + (index % 20),
    rating: Number((3.6 + (index % 14) * 0.1).toFixed(1)),
    reviews: buildReviews(index),
  };
});

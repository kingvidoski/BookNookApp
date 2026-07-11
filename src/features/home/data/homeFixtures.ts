export const authorsFixture = [
  { name: 'Ada Okonkwo', role: 'Novelist' },
  { name: 'Chidi Mensah', role: 'Poet' },
  { name: 'Amaka Bello', role: 'Playwright' },
  { name: 'Tunde Adebayo', role: 'Journalist' },
];

export const promoCopy = [
  { title: 'Special Offer', subtitle: 'Discount 25%' },
  { title: 'Best Sellers', subtitle: 'Up to 15% off' },
  { title: 'New Arrivals', subtitle: 'Free delivery' },
] as const;

export type PromoSlide = {
  id: string;
  title: string;
  subtitle: string;
  bookId?: string;
  coverUri: string;
};

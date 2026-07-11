export const colors = {
  ink: '#121212',
  primary: '#1E1E1E',
  muted: '#A6A6A6',
  border: '#E8E8E8',
  tabBar: '#FAFAFA',
  tint: '#FAF9FD',
  surface: '#FFFFFF',
  danger: '#EF5A56',
  star: '#F5C518',
} as const;

export const layout = {
  screenPadding: 24,
  contentWidth: 327,
  topBarHeight: 100,
  tabBarHeight: 83,
  buttonHeight: 48,
  chipHeight: 36,
  iconCircle: 48,
  bookCardSmall: { width: 127, height: 198 },
  bookCardLarge: { width: 158, height: 214 },
  promoBanner: { width: 327, height: 146 },
} as const;

export const categoryFilters = [
  { id: 'all', label: 'All' },
  { id: 'Fiction', label: 'Novels' },
  { id: 'Self-Help', label: 'Self Love' },
  { id: 'Science', label: 'Science' },
  { id: 'Romance', label: 'Romantic' },
] as const;

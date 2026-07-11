export type Review = {
  id: string;
  author: string;
  rating: number;
  comment: string;
  createdAt: string;
};

export type Book = {
  id: string;
  title: string;
  author: string;
  description: string;
  price: number;
  currency: 'NGN' | 'USD';
  coverColor: string;
  coverImageUrl: string;
  genre: string;
  stock: number;
  rating: number;
  reviews: Review[];
};

export type CartItem = {
  bookId: string;
  title: string;
  author: string;
  price: number;
  currency: Book['currency'];
  coverColor: string;
  coverImageUrl: string;
  quantity: number;
};

export type CheckoutPayload = {
  customerName: string;
  email: string;
  items: CartItem[];
  total: number;
};

export type CheckoutResponse = {
  orderId: string;
  status: 'confirmed';
  total: number;
  createdAt: string;
};

export type PaginatedBooksResponse = {
  data: Book[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
};

export type RequestStatus = 'idle' | 'loading' | 'succeeded' | 'failed';

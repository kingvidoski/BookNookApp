import { booksFixture } from './fixtures/books';
import { ApiError, mockApiConfig } from './config';
import { delay } from '@/utils/format';
import type {
  Book,
  CheckoutPayload,
  CheckoutResponse,
  PaginatedBooksResponse,
} from '@/types';

export type GetBooksParams = {
  page?: number;
  limit?: number;
  q?: string;
};

async function simulateNetwork(): Promise<void> {
  await delay(mockApiConfig.getLatencyMs());

  if (mockApiConfig.shouldFail()) {
    throw new ApiError('Unable to reach The Book Nook API. Please try again.', 503);
  }
}

function filterBooks(query?: string): Book[] {
  const normalized = query?.trim().toLowerCase();

  if (!normalized) {
    return booksFixture;
  }

  return booksFixture.filter(book => {
    return (
      book.title.toLowerCase().includes(normalized) ||
      book.author.toLowerCase().includes(normalized) ||
      book.genre.toLowerCase().includes(normalized)
    );
  });
}

export async function getBooks(params: GetBooksParams = {}): Promise<PaginatedBooksResponse> {
  await simulateNetwork();

  const page = Math.max(1, params.page ?? 1);
  const limit = Math.min(30, Math.max(1, params.limit ?? 10));
  const filtered = filterBooks(params.q);
  const start = (page - 1) * limit;
  const data = filtered.slice(start, start + limit);
  const total = filtered.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));

  return {
    data,
    page,
    limit,
    total,
    totalPages,
    hasMore: page < totalPages,
  };
}

export async function getBookById(id: string): Promise<Book> {
  await simulateNetwork();

  const book = booksFixture.find(item => item.id === id);

  if (!book) {
    throw new ApiError(`Book with id "${id}" was not found.`, 404);
  }

  return book;
}

export async function checkout(payload: CheckoutPayload): Promise<CheckoutResponse> {
  await simulateNetwork();

  if (!payload.customerName.trim() || !payload.email.trim()) {
    throw new ApiError('Customer name and email are required.', 400);
  }

  if (!payload.items.length) {
    throw new ApiError('Your cart is empty.', 400);
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(payload.email.trim())) {
    throw new ApiError('Please provide a valid email address.', 400);
  }

  return {
    orderId: `order-${Date.now()}`,
    status: 'confirmed',
    total: payload.total,
    createdAt: new Date().toISOString(),
  };
}

export const booksApi = {
  getBooks,
  getBookById,
  checkout,
};

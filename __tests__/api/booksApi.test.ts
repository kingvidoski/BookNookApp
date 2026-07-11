import { booksApi, mockApiConfig } from '@/api';

describe('booksApi', () => {
  beforeEach(() => {
    mockApiConfig.reset();
    mockApiConfig.setLatencyMs(0);
  });

  it('returns paginated books', async () => {
    const response = await booksApi.getBooks({ page: 1, limit: 5 });

    expect(response.data).toHaveLength(5);
    expect(response.page).toBe(1);
    expect(response.hasMore).toBe(true);
    expect(response.total).toBeGreaterThan(5);
  });

  it('filters books by search query', async () => {
    const response = await booksApi.getBooks({ page: 1, limit: 20, q: 'Quiet Bookstore' });

    expect(response.data.length).toBeGreaterThan(0);
    expect(response.data[0].title).toMatch(/Quiet Bookstore/i);
  });

  it('returns a book by id', async () => {
    const book = await booksApi.getBookById('book-1');

    expect(book.id).toBe('book-1');
    expect(book.title).toBeTruthy();
    expect(book.reviews.length).toBeGreaterThan(0);
  });

  it('throws when a book is missing', async () => {
    await expect(booksApi.getBookById('missing-book')).rejects.toThrow(/not found/i);
  });

  it('simulates network failures when configured', async () => {
    mockApiConfig.failNextRequest();

    await expect(booksApi.getBooks()).rejects.toThrow(/unable to reach/i);
  });

  it('completes checkout for a valid payload', async () => {
    const response = await booksApi.checkout({
      customerName: 'Ada Lovelace',
      email: 'ada@example.com',
      total: 9000,
      items: [
        {
          bookId: 'book-1',
          title: 'The Quiet Bookstore',
          author: 'Ada Okonkwo',
          price: 4500,
          currency: 'NGN',
          coverColor: '#1D4ED8',
          coverImageUrl:
            'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=127&h=198&q=80',
          quantity: 2,
        },
      ],
    });

    expect(response.status).toBe('confirmed');
    expect(response.orderId).toMatch(/^order-/);
    expect(response.total).toBe(9000);
  });

  it('rejects checkout with invalid email', async () => {
    await expect(
      booksApi.checkout({
        customerName: 'Ada Lovelace',
        email: 'not-an-email',
        total: 4500,
        items: [
          {
            bookId: 'book-1',
            title: 'The Quiet Bookstore',
            author: 'Ada Okonkwo',
            price: 4500,
            currency: 'NGN',
            coverColor: '#1D4ED8',
            coverImageUrl:
              'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=127&h=198&q=80',
            quantity: 1,
          },
        ],
      }),
    ).rejects.toThrow(/valid email/i);
  });
});

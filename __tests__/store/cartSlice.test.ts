import { cartReducer, addToCart, removeFromCart, setQuantity, clearCart } from '@/features/cart/cartSlice';

const sampleCoverImageUrl =
  'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=127&h=198&q=80';

const sampleItem = {
  bookId: 'book-1',
  title: 'The Quiet Bookstore',
  author: 'Ada Okonkwo',
  price: 4500,
  currency: 'NGN' as const,
  coverColor: '#1D4ED8',
  coverImageUrl: sampleCoverImageUrl,
};

describe('cartSlice', () => {
  it('adds a new item to the cart', () => {
    const state = cartReducer(undefined, addToCart(sampleItem));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
  });

  it('increments quantity when the same book is added again', () => {
    const first = cartReducer(undefined, addToCart(sampleItem));
    const second = cartReducer(first, addToCart({ ...sampleItem, quantity: 2 }));

    expect(second.items).toHaveLength(1);
    expect(second.items[0].quantity).toBe(3);
  });

  it('updates and removes quantities correctly', () => {
    const withItem = cartReducer(undefined, addToCart(sampleItem));
    const updated = cartReducer(withItem, setQuantity({ bookId: 'book-1', quantity: 4 }));
    expect(updated.items[0].quantity).toBe(4);

    const removedByQuantity = cartReducer(
      updated,
      setQuantity({ bookId: 'book-1', quantity: 0 }),
    );
    expect(removedByQuantity.items).toHaveLength(0);

    const restored = cartReducer(undefined, addToCart(sampleItem));
    const removed = cartReducer(restored, removeFromCart('book-1'));
    expect(removed.items).toHaveLength(0);
  });

  it('clears the cart', () => {
    const withItem = cartReducer(undefined, addToCart(sampleItem));
    const cleared = cartReducer(withItem, clearCart());

    expect(cleared.items).toHaveLength(0);
  });
});

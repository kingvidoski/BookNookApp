import React from 'react';
import { fireEvent, render, screen } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { CartLineItem } from '@/features/cart/components/CartLineItem';
import { cartReducer } from '@/features/cart/cartSlice';

const item = {
  bookId: 'book-1',
  title: 'The Quiet Bookstore',
  author: 'Ada Okonkwo',
  price: 4500,
  currency: 'NGN' as const,
  coverColor: '#1D4ED8',
  coverImageUrl:
    'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=56&h=80&q=80',
  quantity: 2,
};

async function renderWithStore(ui: React.ReactElement) {
  const store = configureStore({
    reducer: { cart: cartReducer },
  });

  return render(<Provider store={store}>{ui}</Provider>);
}

describe('CartLineItem', () => {
  it('renders quantity and invokes cart actions', async () => {
    const onIncrease = jest.fn();
    const onDecrease = jest.fn();
    const onRemove = jest.fn();

    await renderWithStore(
      <CartLineItem
        item={item}
        onIncrease={onIncrease}
        onDecrease={onDecrease}
        onRemove={onRemove}
      />,
    );

    expect(screen.getByTestId('quantity-book-1')).toHaveTextContent('2');

    await fireEvent.press(screen.getByTestId('increase-quantity-book-1'));
    await fireEvent.press(screen.getByTestId('decrease-quantity-book-1'));
    await fireEvent.press(screen.getByTestId('remove-item-book-1'));

    expect(onIncrease).toHaveBeenCalledWith('book-1');
    expect(onDecrease).toHaveBeenCalledWith('book-1');
    expect(onRemove).toHaveBeenCalledWith('book-1');
  });
});

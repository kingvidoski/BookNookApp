import React from 'react';
import { render, screen, userEvent, waitFor } from '@testing-library/react-native';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { CheckoutScreen } from '@/features/checkout/screens/CheckoutScreen';
import { OrderConfirmationScreen } from '@/features/orders/screens/OrderConfirmationScreen';
import { cartReducer, addToCart } from '@/features/cart/cartSlice';
import { ordersReducer } from '@/features/orders/ordersSlice';
import { mockApiConfig } from '@/api';
import type { CartStackParamList } from '@/navigation/types';

const Stack = createNativeStackNavigator<CartStackParamList>();

async function renderCheckout() {
  const store = configureStore({
    reducer: { cart: cartReducer, orders: ordersReducer },
  });

  store.dispatch(
    addToCart({
      bookId: 'book-1',
      title: 'The Quiet Bookstore',
      author: 'Ada Okonkwo',
      price: 4500,
      currency: 'NGN',
      coverColor: '#1D4ED8',
      coverImageUrl:
        'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=127&h=198&q=80',
      quantity: 1,
    }),
  );

  return render(
    <Provider store={store}>
      <NavigationContainer>
        <Stack.Navigator>
          <Stack.Screen name="Checkout" component={CheckoutScreen} />
          <Stack.Screen name="OrderConfirmation" component={OrderConfirmationScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </Provider>,
  );
}

describe('CheckoutScreen', () => {
  beforeEach(() => {
    mockApiConfig.reset();
    mockApiConfig.setLatencyMs(0);
    jest.useFakeTimers({ advanceTimers: true });
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  it('keeps place-order disabled until customer details are valid', async () => {
    await renderCheckout();

    expect(screen.getByTestId('place-order-button')).toBeDisabled();
    expect(screen.queryByTestId('order-confirmation-screen')).toBeNull();
  });

  it('places an order with valid customer details', async () => {
    const user = userEvent.setup();
    await renderCheckout();

    await user.type(screen.getByTestId('checkout-name-input'), 'Ada Lovelace');
    await user.type(screen.getByTestId('checkout-email-input'), 'ada@example.com');

    await waitFor(() => {
      expect(screen.getByTestId('place-order-button')).toBeEnabled();
    });

    await user.press(screen.getByTestId('place-order-button'));

    expect(await screen.findByTestId('order-confirmation-screen')).toBeTruthy();
  });
});

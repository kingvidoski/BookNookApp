import { configureStore } from '@reduxjs/toolkit';
import { cartReducer } from '@/features/cart/cartSlice';
import { favoritesReducer } from '@/features/favorites/favoritesSlice';
import { ordersReducer } from '@/features/orders/ordersSlice';

export const store = configureStore({
  reducer: {
    cart: cartReducer,
    favorites: favoritesReducer,
    orders: ordersReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

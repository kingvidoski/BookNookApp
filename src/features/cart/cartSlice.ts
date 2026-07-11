import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '@/types';
import { clampQuantity } from '@/utils/format';

type CartState = {
  items: CartItem[];
};

const initialState: CartState = {
  items: [],
};

type AddToCartPayload = Omit<CartItem, 'quantity'> & {
  quantity?: number;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<AddToCartPayload>) {
      const existing = state.items.find(item => item.bookId === action.payload.bookId);
      const quantityToAdd = clampQuantity(action.payload.quantity ?? 1);

      if (existing) {
        existing.quantity = clampQuantity(existing.quantity + quantityToAdd);
        return;
      }

      state.items.push({
        bookId: action.payload.bookId,
        title: action.payload.title,
        author: action.payload.author,
        price: action.payload.price,
        currency: action.payload.currency,
        coverColor: action.payload.coverColor,
        coverImageUrl: action.payload.coverImageUrl,
        quantity: quantityToAdd,
      });
    },
    removeFromCart(state, action: PayloadAction<string>) {
      state.items = state.items.filter(item => item.bookId !== action.payload);
    },
    setQuantity(
      state,
      action: PayloadAction<{
        bookId: string;
        quantity: number;
      }>,
    ) {
      const item = state.items.find(cartItem => cartItem.bookId === action.payload.bookId);

      if (!item) {
        return;
      }

      if (action.payload.quantity < 1) {
        state.items = state.items.filter(cartItem => cartItem.bookId !== action.payload.bookId);
        return;
      }

      item.quantity = clampQuantity(action.payload.quantity);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, setQuantity, clearCart } = cartSlice.actions;
export const cartReducer = cartSlice.reducer;

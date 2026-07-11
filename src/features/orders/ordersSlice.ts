import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { CartItem } from '@/types';

export type OrderStatus =
  | 'waiting'
  | 'out_for_delivery'
  | 'received'
  | 'completed';

export type OrderRecord = {
  id: string;
  customerName: string;
  email: string;
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  currency: CartItem['currency'];
  status: OrderStatus;
  createdAt: string;
};

type OrdersState = {
  items: OrderRecord[];
};

const initialState: OrdersState = {
  items: [],
};

const ordersSlice = createSlice({
  name: 'orders',
  initialState,
  reducers: {
    addOrder: (state, action: PayloadAction<OrderRecord>) => {
      state.items.unshift(action.payload);
    },
    confirmShipper: (state, action: PayloadAction<string>) => {
      const order = state.items.find(item => item.id === action.payload);
      if (order && order.status === 'waiting') {
        order.status = 'out_for_delivery';
      }
    },
    markOrderReceived: (state, action: PayloadAction<string>) => {
      const order = state.items.find(item => item.id === action.payload);
      if (order && order.status === 'out_for_delivery') {
        order.status = 'received';
      }
    },
    markOrderCompleted: (state, action: PayloadAction<string>) => {
      const order = state.items.find(item => item.id === action.payload);
      if (order) {
        order.status = 'completed';
      }
    },
  },
});

export const {
  addOrder,
  confirmShipper,
  markOrderReceived,
  markOrderCompleted,
} = ordersSlice.actions;
export const ordersReducer = ordersSlice.reducer;

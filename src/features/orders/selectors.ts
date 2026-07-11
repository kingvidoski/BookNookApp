import type { RootState } from '@/store';

export const selectOrders = (state: RootState) => state.orders.items;
export const selectLatestOrder = (state: RootState) => state.orders.items[0] ?? null;

import { useMemo, useState } from 'react';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { checkout } from '@/api';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { clearCart } from '@/features/cart/cartSlice';
import { addOrder } from '@/features/orders/ordersSlice';
import {
  selectCartCurrency,
  selectCartItems,
  selectCartSubtotal,
} from '@/features/cart/selectors';
import { canSubmitCheckout } from '@/features/checkout/validation';
import type { CartStackParamList } from '@/navigation/types';

export const SHIPPING_FEE = 500;

export function useCheckout(navigation: NativeStackNavigationProp<CartStackParamList, 'Checkout'>) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const currency = useAppSelector(selectCartCurrency);

  const [customerName, setCustomerName] = useState('');
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const total = subtotal + SHIPPING_FEE;

  const canSubmit = useMemo(
    () =>
      canSubmitCheckout({
        customerName,
        email,
        itemCount: items.length,
        submitting,
      }),
    [customerName, email, items.length, submitting],
  );

  const handleCheckout = async () => {
    if (!canSubmitCheckout({ customerName, email, itemCount: items.length, submitting })) {
      setError('Please provide a valid name and email before checkout.');
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      const response = await checkout({
        customerName: customerName.trim(),
        email: email.trim(),
        items,
        total,
      });

      dispatch(
        addOrder({
          id: response.orderId,
          customerName: customerName.trim(),
          email: email.trim(),
          items,
          subtotal,
          shipping: SHIPPING_FEE,
          total,
          currency,
          status: 'waiting',
          createdAt: response.createdAt,
        }),
      );

      setSubmitting(false);
      dispatch(clearCart());
      navigation.replace('OrderConfirmation', { orderId: response.orderId });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Checkout failed. Please try again.');
      setSubmitting(false);
    }
  };

  return {
    items,
    subtotal,
    currency,
    customerName,
    setCustomerName,
    email,
    setEmail,
    submitting,
    error,
    total,
    canSubmit,
    handleCheckout,
  };
}

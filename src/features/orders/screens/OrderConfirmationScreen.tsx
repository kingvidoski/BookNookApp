import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PriceTag } from '@/components/PriceTag';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { TopBar } from '@/components/ui/TopBar';
import { selectOrders } from '@/features/orders/selectors';
import { useAppSelector } from '@/store/hooks';
import type { CartStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<CartStackParamList, 'OrderConfirmation'>;

export function OrderConfirmationScreen({ navigation, route }: Props) {
  const orders = useAppSelector(selectOrders);
  const order = orders.find(item => item.id === route.params.orderId);

  const deliveryWindow = useMemo(() => {
    const start = new Date();
    start.setMinutes(start.getMinutes() + 10);
    const end = new Date(start);
    end.setMinutes(end.getMinutes() + 15);
    const fmt = (d: Date) =>
      `${String(d.getHours()).padStart(2, '0')}.${String(d.getMinutes()).padStart(2, '0')}`;
    return { label: '10 - 15 mins', time: `${fmt(start)} - ${fmt(end)}` };
  }, []);

  if (!order) {
    return (
      <View className="flex-1 items-center justify-center bg-nook-surface px-6">
        <Text className="text-base text-nook-muted">Order not found.</Text>
      </View>
    );
  }

  return (
    <View className="flex-1 bg-nook-surface" testID="order-confirmation-screen">
      <TopBar
        variant="title"
        title="Checkout"
        showBack
        showNotification={false}
        onBackPress={() => navigation.popToTop()}
      />
      <ScrollView className="px-6" contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="mb-4 rounded-3xl bg-nook-tint px-5 py-6">
          <Text className="text-center text-base font-semibold text-nook-ink">Thankyou 👋</Text>
          <Text className="mt-3 text-center text-2xl font-bold text-nook-ink">
            Your order is confirmed
          </Text>
          <Text className="mt-2 text-center text-sm text-nook-muted">Order #{order.id}</Text>
        </View>

        <Text className="mb-4 text-center text-sm text-nook-muted">
          Do you want to cancel your order?{' '}
          <Text className="font-bold text-nook-ink">Cancel</Text>
        </Text>

        <Text className="mb-3 text-base font-bold text-nook-ink">Order Details</Text>
        <View className="mb-6 rounded-2xl border border-nook-border p-4">
          {order.items.map(item => (
            <View
              key={item.bookId}
              className="mb-3 flex-row items-center justify-between border-b border-nook-border pb-3">
              <Text className="flex-1 pr-3 text-sm text-nook-ink" numberOfLines={1}>
                {item.quantity}x {item.title}
              </Text>
              <PriceTag
                amount={item.price * item.quantity}
                currency={item.currency}
                className="text-sm text-nook-ink"
              />
            </View>
          ))}

          <View className="mb-2 flex-row items-center justify-between">
            <Text className="text-sm text-nook-muted">Subtotal</Text>
            <PriceTag
              amount={order.subtotal}
              currency={order.currency}
              className="text-sm text-nook-ink"
            />
          </View>
          <View className="mb-2 flex-row items-center justify-between">
            <Text className="text-sm text-nook-muted">Shipping</Text>
            <PriceTag
              amount={order.shipping}
              currency={order.currency}
              className="text-sm text-nook-ink"
            />
          </View>
          <View className="mb-4 flex-row items-center justify-between border-t border-nook-border pt-3">
            <Text className="text-sm font-bold text-nook-ink">Total Payment</Text>
            <PriceTag
              amount={order.total}
              currency={order.currency}
              className="text-base font-bold text-nook-ink"
            />
          </View>

          <View className="flex-row items-center justify-between">
            <Text className="text-sm text-nook-muted">Delivery in</Text>
            <Text className="text-sm text-nook-ink">{deliveryWindow.label}</Text>
          </View>
          <View className="mt-2 flex-row items-center justify-between">
            <Text className="text-sm text-nook-muted">Time</Text>
            <Text className="text-sm text-nook-ink">{deliveryWindow.time}</Text>
          </View>
        </View>

        <PrimaryButton
          label="Order Status"
          variant="secondary"
          onPress={() => navigation.navigate('OrderStatus', { orderId: order.id })}
          testID="order-confirmation-status-button"
        />
      </ScrollView>
    </View>
  );
}

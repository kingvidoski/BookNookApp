import React from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { TopBar } from '@/components/ui/TopBar';
import { PriceTag } from '@/components/PriceTag';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { confirmShipper, markOrderReceived } from '@/features/orders/ordersSlice';
import { selectOrders } from '@/features/orders/selectors';
import type { CartStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<CartStackParamList, 'OrderStatus'>;

function statusCopy(status: string) {
  switch (status) {
    case 'waiting':
      return {
        title: 'Order Received',
        subtitle: 'Waiting for shipper confirmation',
      };
    case 'out_for_delivery':
      return {
        title: 'Out for delivery',
        subtitle: 'Your shipper is on the way',
      };
    case 'received':
    case 'completed':
      return {
        title: 'Delivered',
        subtitle: 'This order has been completed',
      };
    default:
      return {
        title: 'Order update',
        subtitle: 'Check back soon for the latest status',
      };
  }
}

export function OrderStatusScreen({ navigation, route }: Props) {
  const dispatch = useAppDispatch();
  const orders = useAppSelector(selectOrders);
  const order = orders.find(item => item.id === route.params.orderId);

  if (!order) {
    return (
      <View className="flex-1 items-center justify-center bg-nook-surface px-6">
        <Text className="text-base text-nook-muted">Order not found.</Text>
      </View>
    );
  }

  const copy = statusCopy(order.status);
  const canMarkReceived = order.status === 'out_for_delivery';
  const canConfirmShipper = order.status === 'waiting';

  return (
    <View className="flex-1 bg-nook-surface" testID="checkout-success">
      <TopBar
        variant="title"
        title="Order Status"
        showBack
        showNotification={false}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView className="px-6" contentContainerStyle={{ paddingBottom: 40 }}>
        <View className="mb-6 rounded-2xl bg-nook-tint p-4">
          <Text className="text-sm font-bold text-nook-primary">{copy.title}</Text>
          <Text className="mt-1 text-xs text-nook-muted">{copy.subtitle}</Text>
        </View>

        <Text className="mb-4 text-base font-bold text-nook-ink">Order Details</Text>
        {order.items.map(item => (
          <View
            key={item.bookId}
            className="mb-3 flex-row items-center justify-between border-b border-nook-border pb-3">
            <View className="flex-1 pr-3">
              <Text className="text-sm font-medium text-nook-ink" numberOfLines={1}>
                {item.title}
              </Text>
              <Text className="text-xs text-nook-muted">Qty {item.quantity}</Text>
            </View>
            <PriceTag
              amount={item.price * item.quantity}
              currency={item.currency}
              className="text-sm text-nook-ink"
            />
          </View>
        ))}

        <View className="mt-4 rounded-2xl border border-nook-border p-4">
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
          <View className="mt-2 flex-row items-center justify-between border-t border-nook-border pt-3">
            <Text className="text-sm font-bold text-nook-ink">Total</Text>
            <PriceTag
              amount={order.total}
              currency={order.currency}
              className="text-base font-bold text-nook-ink"
            />
          </View>
        </View>

        <View className="mt-6 gap-3">
          {canConfirmShipper ? (
            <PrimaryButton
              label="Shipper confirmed"
              variant="secondary"
              onPress={() => dispatch(confirmShipper(order.id))}
              testID="confirm-shipper-button"
            />
          ) : null}

          {canMarkReceived ? (
            <PrimaryButton
              label="Mark as received"
              onPress={() => {
                dispatch(markOrderReceived(order.id));
                navigation.replace('OrderSuccess', { orderId: order.id });
              }}
              testID="mark-received-button"
            />
          ) : null}

          {canConfirmShipper ? (
            <Text className="text-center text-xs text-nook-muted">
              Mark as received unlocks after the shipper confirms pickup.
            </Text>
          ) : null}
        </View>
      </ScrollView>
    </View>
  );
}

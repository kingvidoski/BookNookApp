import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { markOrderCompleted } from '@/features/orders/ordersSlice';
import { selectOrders } from '@/features/orders/selectors';
import type { CartStackParamList } from '@/navigation/types';
import { navigateToHome } from '@/navigation/navigateToHome';

type Props = NativeStackScreenProps<CartStackParamList, 'OrderSuccess'>;

export function OrderSuccessScreen({ navigation, route }: Props) {
  const dispatch = useAppDispatch();
  const orders = useAppSelector(selectOrders);
  const order = orders.find(item => item.id === route.params.orderId);
  const [rating, setRating] = useState(4);

  React.useEffect(() => {
    if (order && order.status !== 'completed') {
      dispatch(markOrderCompleted(order.id));
    }
  }, [dispatch, order]);

  return (
    <View className="flex-1 bg-nook-surface px-6" testID="order-success-screen">
      <View className="flex-1 items-center justify-center">
        <View className="mb-6 h-28 w-28 items-center justify-center rounded-full bg-nook-tint">
          <Text className="text-4xl">📦</Text>
        </View>
        <Text className="mb-2 text-center text-2xl font-bold text-nook-ink">
          You Received The Order!
        </Text>
        <Text className="mb-8 text-sm text-nook-muted">Order #{route.params.orderId}</Text>

        <View className="mb-8 w-full rounded-3xl bg-nook-tint px-5 py-5">
          <Text className="mb-2 text-base font-bold text-nook-ink">
            Tell us your feedback 🙌
          </Text>
          <Text className="mb-4 text-sm leading-5 text-nook-muted">
            How was your Book Nook delivery? Your rating helps us improve the next order.
          </Text>
          <View className="mb-4 flex-row items-center justify-center">
            {[1, 2, 3, 4, 5].map(star => {
              const filled = star <= rating;
              return (
                <Pressable
                  key={star}
                  accessibilityRole="button"
                  accessibilityLabel={`${star} stars`}
                  hitSlop={6}
                  className="px-1"
                  onPress={() => setRating(star)}>
                  <Text className={`text-2xl ${filled ? 'text-nook-star' : 'text-nook-border'}`}>
                    ★
                  </Text>
                </Pressable>
              );
            })}
          </View>
          <Text className="text-center text-sm font-medium text-nook-ink">
            Write something for us!
          </Text>
        </View>
      </View>

      <View className="pb-8">
        <PrimaryButton
          label="Done"
          onPress={() => navigateToHome(navigation)}
          testID="order-success-done"
        />
      </View>
    </View>
  );
}

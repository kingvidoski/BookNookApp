import React from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TopBar } from '@/components/ui/TopBar';
import { PriceTag } from '@/components/PriceTag';
import { useAppSelector } from '@/store/hooks';
import { selectOrders } from '@/features/orders/selectors';
import type { ProfileStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<ProfileStackParamList, 'OrderHistory'>;

export function OrderHistoryScreen({ navigation }: Props) {
  const orders = useAppSelector(selectOrders);

  return (
    <View className="flex-1 bg-nook-surface">
      <TopBar
        variant="title"
        title="Order History"
        showBack
        showNotification={false}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView className="px-6">
        {orders.length === 0 ? (
          <Text className="py-8 text-center text-sm text-nook-muted">No orders yet.</Text>
        ) : (
          orders.map(order => (
            <View key={order.id} className="mb-4 rounded-2xl border border-nook-border p-4">
              <Text className="text-sm font-bold text-nook-ink">{order.id}</Text>
              <Text className="mt-1 text-xs text-nook-muted">{order.status}</Text>
              <View className="mt-3 flex-row items-center justify-between">
                <Text className="text-xs text-nook-muted">{order.items.length} items</Text>
                <PriceTag amount={order.total} currency={order.currency} className="text-sm font-bold text-nook-ink" />
              </View>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { RemoteImage } from '@/components/RemoteImage';
import { TopBar } from '@/components/ui/TopBar';
import type { HomeStackParamList } from '@/navigation/types';
import { getBookCoverImageUrl } from '@/utils/images';

type Props = NativeStackScreenProps<HomeStackParamList, 'Notifications'>;

const deliveryNotifications = [
  {
    id: '1',
    title: 'The Quiet Bookstore',
    bookId: 'book-1',
    status: 'On the way',
    items: 1,
    section: 'Current',
  },
  {
    id: '2',
    title: 'Margins of Tomorrow',
    bookId: 'book-2',
    status: 'Delivered',
    items: 2,
    section: 'October 2021',
  },
  {
    id: '3',
    title: 'Lagos After Rain',
    bookId: 'book-3',
    status: 'Cancelled',
    items: 1,
    section: 'October 2021',
  },
];

const promoNotifications = [
  {
    id: 'p1',
    type: 'Promotion',
    date: 'Oct 12, 10:30 AM',
    body: '50% discount on selected titles this week.',
  },
  {
    id: 'p2',
    type: 'Information',
    date: 'Oct 8, 3:15 PM',
    body: 'Your favorite author just released a new book.',
  },
];

function DeliveryRow({
  item,
  onPress,
}: {
  item: (typeof deliveryNotifications)[number];
  onPress?: () => void;
}) {
  return (
    <Pressable
      className="mb-3 flex-row items-center rounded-2xl border border-nook-border p-4"
      onPress={onPress}
      disabled={!onPress}>
      <RemoteImage
        uri={getBookCoverImageUrl(item.bookId, 96, 96)}
        width={48}
        height={48}
        borderRadius={12}
        lazy={false}
        style={{ marginRight: 12 }}
      />
      <View className="flex-1">
        <Text className="text-sm font-medium text-nook-ink">{item.title}</Text>
        <Text className="text-xs text-nook-muted">
          {item.status} • {item.items} items
        </Text>
      </View>
    </Pressable>
  );
}

export function NotificationsScreen({ navigation }: Props) {
  return (
    <View className="flex-1 bg-nook-surface" testID="notifications-screen">
      <TopBar
        variant="title"
        title="Notifications"
        showBack
        showNotification={false}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView className="px-6" contentContainerStyle={{ paddingBottom: 24 }}>
        <Text className="mb-3 text-sm font-bold text-nook-ink">Current</Text>
        {deliveryNotifications
          .filter(item => item.section === 'Current')
          .map(item => (
            <DeliveryRow
              key={item.id}
              item={item}
              onPress={() =>
                navigation.navigate('NotificationDetail', {
                  id: item.id,
                  title: item.title,
                  body: `${item.status} • ${item.items} items`,
                  type: 'Delivery',
                })
              }
            />
          ))}

        <Text className="mb-3 mt-4 text-sm font-bold text-nook-ink">October 2021</Text>
        {deliveryNotifications
          .filter(item => item.section !== 'Current')
          .map(item => (
            <DeliveryRow key={item.id} item={item} />
          ))}

        <Text className="mb-3 mt-6 text-sm font-bold text-nook-ink">News & Promo</Text>
        {promoNotifications.map(item => (
          <Pressable
            key={item.id}
            className="mb-3 border-b border-nook-border pb-4"
            onPress={() =>
              navigation.navigate('NotificationDetail', {
                id: item.id,
                title: item.type,
                body: item.body,
                type: item.type,
              })
            }>
            <Text className="text-xs text-nook-muted">
              {item.type} • {item.date}
            </Text>
            <Text className="mt-1 text-sm text-nook-ink">{item.body}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

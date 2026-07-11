import React from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TopBar } from '@/components/ui/TopBar';
import type { HomeStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'NotificationDetail'>;

export function NotificationDetailScreen({ navigation, route }: Props) {
  const { title, body, type } = route.params;

  return (
    <View className="flex-1 bg-nook-surface">
      <TopBar
        variant="title"
        title={type}
        showBack
        showNotification={false}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView className="px-6">
        <View className="mb-6 h-36 justify-end rounded-3xl bg-nook-primary p-5">
          <Text className="text-xs uppercase tracking-widest text-white/70">{type}</Text>
          <Text className="mt-1 text-2xl font-bold text-white">{title}</Text>
        </View>
        <Text className="text-sm leading-6 text-nook-muted">{body}</Text>
        <Text className="mt-4 text-sm leading-6 text-nook-muted">
          Stay tuned for more updates from Book Nook. This notification is part of the delivery
          and promotions experience in the Book Nook app.
        </Text>
      </ScrollView>
    </View>
  );
}

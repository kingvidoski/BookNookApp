import React from 'react';
import { View } from 'react-native';
import { Text } from '@/theme/FontText';

type EmptyStateProps = {
  title: string;
  message: string;
};

export function EmptyState({ title, message }: EmptyStateProps) {
  return (
    <View className="items-center px-6 py-10">
      <Text className="mb-2 text-xl font-bold text-nook-ink">{title}</Text>
      <Text className="text-center text-base text-nook-muted">{message}</Text>
    </View>
  );
}

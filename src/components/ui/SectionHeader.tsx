import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onActionPress?: () => void;
};

export function SectionHeader({ title, actionLabel = 'See all', onActionPress }: SectionHeaderProps) {
  return (
    <View className="mb-4 flex-row items-center justify-between">
      <Text className="text-2xl font-bold text-nook-ink">{title}</Text>
      {onActionPress ? (
        <Pressable accessibilityRole="button" onPress={onActionPress}>
          <Text className="text-base text-nook-ink">{actionLabel}</Text>
        </Pressable>
      ) : null}
    </View>
  );
}

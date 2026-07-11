import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';

type CategoryChipProps = {
  label: string;
  active?: boolean;
  onPress?: () => void;
};

export function CategoryChip({ label, active, onPress }: CategoryChipProps) {
  return (
    <Pressable accessibilityRole="button" className="mr-6 items-center pb-3" onPress={onPress}>
      <Text className={`text-lg ${active ? 'font-bold text-nook-ink' : 'text-nook-muted'}`}>
        {label}
      </Text>
      {active ? <View className="mt-1.5 h-0.5 w-full rounded-full bg-nook-ink" /> : null}
    </Pressable>
  );
}

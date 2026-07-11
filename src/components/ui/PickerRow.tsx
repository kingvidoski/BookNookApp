import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';
import { AppIcon } from '@/components/AppIcon';

type PickerRowProps = {
  icon?: React.ReactNode;
  label: string;
  value?: string;
  onPress?: () => void;
  testID?: string;
};

export function PickerRow({ icon, label, value, onPress, testID }: PickerRowProps) {
  return (
    <Pressable
      accessibilityRole="button"
      className="mb-3 flex-row items-center rounded-2xl border border-nook-border bg-nook-surface px-4 py-4"
      onPress={onPress}
      testID={testID}>
      <View className="mr-3 h-11 w-11 items-center justify-center rounded-full bg-nook-tint">
        {icon ?? <AppIcon name="location" size={20} />}
      </View>
      <View className="flex-1">
        <Text className="text-sm font-medium text-nook-ink">{label}</Text>
        {value ? <Text className="mt-1 text-xs text-nook-muted">{value}</Text> : null}
      </View>
      <AppIcon name="chevron" size={16} />
    </Pressable>
  );
}

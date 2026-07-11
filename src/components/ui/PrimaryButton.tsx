import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';

type PrimaryButtonProps = {
  label: string;
  onPress?: () => void;
  disabled?: boolean;
  loading?: boolean;
  testID?: string;
  variant?: 'primary' | 'secondary' | 'danger';
};

export function PrimaryButton({
  label,
  onPress,
  disabled,
  loading,
  testID,
  variant = 'primary',
}: PrimaryButtonProps) {
  const isDisabled = disabled || loading;
  const bgClass =
    variant === 'danger'
      ? 'bg-nook-danger'
      : variant === 'secondary'
        ? 'border border-nook-border bg-nook-surface'
        : isDisabled
          ? 'bg-nook-border'
          : 'bg-nook-primary';

  const textClass =
    variant === 'secondary' ? 'text-nook-ink' : 'font-bold text-white';

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: isDisabled }}
      className={`h-12 w-full items-center justify-center rounded-2xl ${bgClass}`}
      disabled={isDisabled}
      onPress={onPress}
      testID={testID}>
      <Text className={`text-sm ${textClass}`}>{loading ? 'Please wait...' : label}</Text>
    </Pressable>
  );
}

import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';
import { PrimaryButton } from '@/components/ui/PrimaryButton';

type ErrorStateProps = {
  message: string;
  onRetry?: () => void;
};

export function ErrorState({ message, onRetry }: ErrorStateProps) {
  return (
    <View className="flex-1 items-center justify-center bg-nook-surface px-6">
      <Text className="mb-2 text-lg font-bold text-nook-ink">Something went wrong</Text>
      <Text className="mb-5 text-center text-sm text-nook-muted">{message}</Text>
      {onRetry ? <PrimaryButton label="Try again" onPress={onRetry} /> : null}
    </View>
  );
}

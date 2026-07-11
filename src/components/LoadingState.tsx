import React, { type ReactNode } from 'react';
import { View } from 'react-native';
import { Text } from '@/theme/FontText';

type LoadingStateProps = {
  message?: string;
  children?: ReactNode;
};

export function LoadingState({ message = 'Loading...', children }: LoadingStateProps) {
  if (children) {
    return <>{children}</>;
  }

  return (
    <View className="flex-1 items-center justify-center bg-nook-surface px-6">
      <Text className="text-sm text-nook-muted">{message}</Text>
    </View>
  );
}

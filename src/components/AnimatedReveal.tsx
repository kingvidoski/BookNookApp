import React, { useEffect, type ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';

type AnimatedRevealProps = {
  children: ReactNode;
  delay?: number;
  duration?: number;
  offsetY?: number;
  offsetX?: number;
  className?: string;
  style?: StyleProp<ViewStyle>;
};

export function AnimatedReveal({
  children,
  delay = 0,
  duration = 420,
  offsetY = 14,
  offsetX = 0,
  className,
  style,
}: AnimatedRevealProps) {
  const progress = useSharedValue(0);

  useEffect(() => {
    progress.value = 0;
    progress.value = withDelay(
      delay,
      withTiming(1, {
        duration,
        easing: Easing.out(Easing.cubic),
      }),
    );
  }, [delay, duration, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [
      { translateX: (1 - progress.value) * offsetX },
      { translateY: (1 - progress.value) * offsetY },
    ],
  }));

  return (
    <Animated.View className={className} style={[style, animatedStyle]}>
      {children}
    </Animated.View>
  );
}

export function staggerDelay(index: number, step = 45, maxIndex = 8): number {
  return Math.min(index, maxIndex) * step;
}

export const homeReveal = {
  promo: 0,
  topOfWeek: 120,
  vendors: 260,
  authors: 400,
} as const;

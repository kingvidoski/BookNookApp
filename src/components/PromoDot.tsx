import React, { useEffect } from 'react';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';

type PromoDotProps = {
  active: boolean;
};

export function PromoDot({ active }: PromoDotProps) {
  const progress = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(active ? 1 : 0, {
      duration: 220,
      easing: Easing.out(Easing.cubic),
    });
  }, [active, progress]);

  const style = useAnimatedStyle(() => ({
    width: interpolate(progress.value, [0, 1], [6, 16]),
    opacity: interpolate(progress.value, [0, 1], [0.35, 1]),
    backgroundColor: '#1E1E1E',
    height: 6,
    borderRadius: 999,
    marginHorizontal: 3,
  }));

  return <Animated.View style={style} />;
}

import React, { useEffect, useRef } from 'react';
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withTiming,
} from 'react-native-reanimated';
import { BookCover } from '@/features/books/components/BookCover';

const HERO = { width: 220, height: 300 } as const;
export const FLY_DURATION_MS = 720;
export const FLY_STAGGER_MS = 140;

const END_SCALE = 0.045;

type FlyingBookCoverProps = {
  title: string;
  color: string;
  imageUrl?: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  delayMs: number;
  pathOffset: number;
  onComplete: () => void;
};

export function FlyingBookCover({
  title,
  color,
  imageUrl,
  startX,
  startY,
  endX,
  endY,
  delayMs,
  pathOffset,
  onComplete,
}: FlyingBookCoverProps) {
  const progress = useSharedValue(0);
  const opacity = useSharedValue(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    const notifyComplete = () => {
      onCompleteRef.current();
    };

    opacity.value = withDelay(delayMs, withTiming(1, { duration: 60 }));
    progress.value = withDelay(
      delayMs,
      withTiming(
        1,
        {
          duration: FLY_DURATION_MS,
          easing: Easing.bezier(0.22, 0.1, 0.18, 1),
        },
        finished => {
          if (finished) {
            runOnJS(notifyComplete)();
          }
        },
      ),
    );
  }, [delayMs, opacity, progress]);

  const style = useAnimatedStyle(() => {
    const t = progress.value;
    const fromX = startX + pathOffset;
    const fromY = startY + pathOffset * 0.4;
    const toX = endX + pathOffset * 0.15;
    const toY = endY;

    const scale = interpolate(
      t,
      [0, 0.35, 0.65, 0.85, 1],
      [1, 0.72, 0.38, 0.14, END_SCALE],
      Extrapolation.CLAMP,
    );

    const fade = interpolate(t, [0, 0.72, 0.9, 1], [1, 1, 0.55, 0], Extrapolation.CLAMP);

    const tuck = interpolate(t, [0.8, 1], [0, 6], Extrapolation.CLAMP);

    return {
      position: 'absolute' as const,
      left: 0,
      top: 0,
      width: HERO.width,
      height: HERO.height,
      opacity: opacity.value * fade,
      zIndex: 40,
      transform: [
        { translateX: fromX + (toX - fromX) * t },
        { translateY: fromY + (toY - fromY) * t + tuck },
        { scale },
        { rotate: `${(-10 - pathOffset * 0.35) * t}deg` },
      ],
    };
  });

  return (
    <Animated.View pointerEvents="none" style={style} testID="flying-book-cover">
      <BookCover title={title} color={color} imageUrl={imageUrl} size="hero" lazy={false} />
    </Animated.View>
  );
}

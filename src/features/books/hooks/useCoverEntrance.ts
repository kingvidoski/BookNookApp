import { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {
  BOOK_COVER_TRANSITION_MS,
  bookCoverEasing,
  type CoverSourceLayout,
} from '@/features/books/sharedTransition';

const HERO_RADIUS = 16;

export function useCoverEntrance(sourceLayout?: CoverSourceLayout) {
  const screenRef = useRef<View>(null);
  const targetRef = useRef<View>(null);
  const startedRef = useRef(false);
  const [flying, setFlying] = useState(Boolean(sourceLayout));

  const left = useSharedValue(0);
  const top = useSharedValue(0);
  const width = useSharedValue(sourceLayout?.width ?? 220);
  const height = useSharedValue(sourceLayout?.height ?? 300);
  const radius = useSharedValue(
    sourceLayout ? Math.min(sourceLayout.width, sourceLayout.height) * 0.08 : HERO_RADIUS,
  );
  const contentOpacity = useSharedValue(sourceLayout ? 0 : 1);

  const finish = useCallback(() => setFlying(false), []);

  const startEntrance = useCallback(() => {
    if (!sourceLayout || startedRef.current) return;
    startedRef.current = true;

    screenRef.current?.measureInWindow((screenX, screenY) => {
      left.value = sourceLayout.x - screenX;
      top.value = sourceLayout.y - screenY;
      width.value = sourceLayout.width;
      height.value = sourceLayout.height;

      targetRef.current?.measureInWindow((x, y, w, h) => {
        if (w <= 0 || h <= 0) {
          contentOpacity.value = 1;
          finish();
          return;
        }

        const config = {
          duration: BOOK_COVER_TRANSITION_MS,
          easing: bookCoverEasing,
        };
        contentOpacity.value = withTiming(1, config);
        left.value = withTiming(x - screenX, config);
        top.value = withTiming(y - screenY, config);
        width.value = withTiming(w, config);
        height.value = withTiming(h, config);
        radius.value = withTiming(HERO_RADIUS, config, finished => {
          if (finished) runOnJS(finish)();
        });
      });
    });
  }, [contentOpacity, finish, height, left, radius, sourceLayout, top, width]);

  const overlayStyle = useAnimatedStyle(() => ({
    position: 'absolute' as const,
    left: left.value,
    top: top.value,
    width: width.value,
    height: height.value,
    borderRadius: radius.value,
    overflow: 'hidden' as const,
    zIndex: 1000,
    elevation: 30,
  }));

  const contentStyle = useAnimatedStyle(() => ({
    flex: 1,
    opacity: contentOpacity.value,
  }));

  return {
    screenRef,
    targetRef,
    flying,
    overlayStyle,
    contentStyle,
    startEntrance,
  };
}

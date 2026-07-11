import React from 'react';
import { View } from 'react-native';
import Animated from 'react-native-reanimated';
import type { AnimatedStyle } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';
import { BookCover } from '@/features/books/components/BookCover';

const HERO = { width: 220, height: 300 } as const;

type Props = {
  coverRef: React.RefObject<View | null>;
  targetRef: React.RefObject<View | null>;
  heroStyle: AnimatedStyle<ViewStyle>;
  title: string;
  color: string;
  imageUrl?: string;
  show: boolean;
  hideWhileFlying: boolean;
  onTargetLayout?: () => void;
};

export function BookDetailsHero({
  coverRef,
  targetRef,
  heroStyle,
  title,
  color,
  imageUrl,
  show,
  hideWhileFlying,
  onTargetLayout,
}: Props) {
  return (
    <View className="min-h-[380px] flex-1 items-center justify-center py-4">
      <View ref={targetRef} collapsable={false} onLayout={onTargetLayout}>
        <View ref={coverRef} collapsable={false}>
          {!show ? null : hideWhileFlying ? (
            <View style={{ width: HERO.width, height: HERO.height }} />
          ) : (
            <Animated.View style={heroStyle}>
              <BookCover
                title={title}
                color={color}
                imageUrl={imageUrl}
                size="hero"
                lazy={false}
                fadeIn={false}
              />
            </Animated.View>
          )}
        </View>
      </View>
    </View>
  );
}

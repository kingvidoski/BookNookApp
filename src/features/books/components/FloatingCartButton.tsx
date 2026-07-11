import React, { forwardRef, useEffect } from 'react';
import { View } from 'react-native';
import { Pressable } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Text } from '@/theme/FontText';
import { AppIcon } from '@/components/AppIcon';
import { colors } from '@/theme/tokens';

type FloatingCartButtonProps = {
  count: number;
  onPress: () => void;
  pulseKey: number;
};

export const FloatingCartButton = forwardRef<View, FloatingCartButtonProps>(
  function FloatingCartButton({ count, onPress, pulseKey }, ref) {
    const scale = useSharedValue(1);
    const badgeScale = useSharedValue(1);

    useEffect(() => {
      if (pulseKey === 0) return;
      scale.value = withSequence(
        withSpring(1.18, { damping: 8, stiffness: 220 }),
        withSpring(1, { damping: 12, stiffness: 180 }),
      );
      badgeScale.value = withSequence(
        withTiming(1.35, { duration: 140, easing: Easing.out(Easing.cubic) }),
        withSpring(1, { damping: 10, stiffness: 200 }),
      );
    }, [badgeScale, pulseKey, scale]);

    const cartStyle = useAnimatedStyle(() => ({
      transform: [{ scale: scale.value }],
    }));

    const badgeStyle = useAnimatedStyle(() => ({
      transform: [{ scale: badgeScale.value }],
    }));

    return (
      <View ref={ref} collapsable={false} style={{ zIndex: 100, elevation: 24 }}>
        <Animated.View style={cartStyle}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={count > 0 ? `Cart, ${count} items` : 'Cart'}
            onPress={onPress}
            hitSlop={12}
            style={{
              width: 64,
              height: 64,
              borderRadius: 32,
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: colors.primary,
              elevation: 8,
              shadowColor: colors.ink,
              shadowOffset: { width: 0, height: 6 },
              shadowOpacity: 0.22,
              shadowRadius: 10,
            }}
            testID="floating-cart-button">
            <AppIcon name="cart" size={28} color="#FFFFFF" />
            {count > 0 ? (
              <Animated.View
                style={[
                  badgeStyle,
                  {
                    position: 'absolute',
                    right: -4,
                    top: -4,
                    minWidth: 22,
                    alignItems: 'center',
                    borderRadius: 11,
                    backgroundColor: colors.danger,
                    paddingHorizontal: 6,
                    paddingVertical: 2,
                  },
                ]}
                testID="floating-cart-badge">
                <Text className="text-[11px] font-bold text-white">
                  {count > 99 ? '99+' : count}
                </Text>
              </Animated.View>
            ) : null}
          </Pressable>
        </Animated.View>
      </View>
    );
  },
);

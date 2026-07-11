import React from 'react';
import { Image, StyleSheet, View } from 'react-native';
import Animated, { type AnimatedStyle } from 'react-native-reanimated';
import type { ViewStyle } from 'react-native';
import { Text } from '@/theme/FontText';

type Props = {
  style: AnimatedStyle<ViewStyle>;
  title: string;
  color: string;
  imageUrl?: string;
};

export function CoverEntranceOverlay({ style, title, color, imageUrl }: Props) {
  return (
    <Animated.View style={style} pointerEvents="none">
      {imageUrl ? (
        <Image source={{ uri: imageUrl }} style={StyleSheet.absoluteFill} resizeMode="cover" />
      ) : (
        <View className="flex-1 items-center justify-center px-3" style={{ backgroundColor: color }}>
          <Text className="text-center text-sm font-bold text-white" numberOfLines={4}>
            {title}
          </Text>
        </View>
      )}
    </Animated.View>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import {
  Animated,
  Image,
  InteractionManager,
  StyleSheet,
  View,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { toThumbnailUrl } from '@/utils/images';

type RemoteImageProps = {
  uri: string;
  width: number;
  height: number;
  borderRadius?: number;
  lazy?: boolean;
  fadeIn?: boolean;
  testID?: string;
  style?: StyleProp<ViewStyle>;
  onError?: () => void;
};

export function RemoteImage({
  uri,
  width,
  height,
  borderRadius = 12,
  lazy = true,
  fadeIn = true,
  testID,
  style,
  onError,
}: RemoteImageProps) {
  const [shouldLoad, setShouldLoad] = useState(!lazy);
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const fullOpacity = useRef(new Animated.Value(fadeIn ? 0 : 1)).current;

  useEffect(() => {
    if (!lazy) {
      setShouldLoad(true);
      return;
    }

    const task = InteractionManager.runAfterInteractions(() => setShouldLoad(true));
    return () => task.cancel();
  }, [lazy, uri]);

  useEffect(() => {
    setHasError(false);
    setIsLoaded(false);
    fullOpacity.setValue(fadeIn ? 0 : 1);
  }, [fadeIn, fullOpacity, uri]);

  const containerStyle = [{ width, height, borderRadius, overflow: 'hidden' as const }, style];

  if (hasError) {
    return (
      <View
        className="bg-nook-border"
        style={containerStyle}
        testID={testID ? `${testID}-error` : undefined}
      />
    );
  }

  if (!shouldLoad) {
    return (
      <View
        className="bg-nook-border"
        style={containerStyle}
        testID={testID ? `${testID}-placeholder` : undefined}
      />
    );
  }

  const thumbUri = toThumbnailUrl(uri);

  return (
    <View style={containerStyle} testID={testID}>
      <Image
        source={{ uri: thumbUri }}
        style={StyleSheet.absoluteFill}
        blurRadius={isLoaded ? 0 : 18}
        resizeMode="cover"
        accessibilityIgnoresInvertColors
      />
      <Animated.Image
        source={{ uri }}
        style={[StyleSheet.absoluteFill, { opacity: fullOpacity }]}
        resizeMode="cover"
        onLoad={() => {
          setIsLoaded(true);
          if (!fadeIn) {
            fullOpacity.setValue(1);
            return;
          }
          Animated.timing(fullOpacity, {
            toValue: 1,
            duration: 320,
            useNativeDriver: true,
          }).start();
        }}
        onError={() => {
          setHasError(true);
          onError?.();
        }}
      />
    </View>
  );
}

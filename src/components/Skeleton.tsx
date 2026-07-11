import React, { useEffect } from 'react';
import { View, type ViewProps } from 'react-native';
import Animated, {
  Easing,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';

type SkeletonProps = ViewProps & {
  className?: string;
  width?: number | `${number}%`;
  height?: number;
  borderRadius?: number;
};

export function Skeleton({
  className,
  width,
  height,
  borderRadius = 12,
  style,
  ...rest
}: SkeletonProps) {
  const pulse = useSharedValue(0);

  useEffect(() => {
    pulse.value = withRepeat(
      withTiming(1, { duration: 1100, easing: Easing.inOut(Easing.ease) }),
      -1,
      true,
    );
  }, [pulse]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(pulse.value, [0, 1], [0.45, 1]),
  }));

  return (
    <Animated.View
      className={className}
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: '#E8E8E8',
        },
        style,
        animatedStyle,
      ]}
      {...rest}
    />
  );
}

export function SkeletonCircle({ size = 64, className }: { size?: number; className?: string }) {
  return <Skeleton className={className} width={size} height={size} borderRadius={size / 2} />;
}

export function HomeSkeleton() {
  return (
    <View className="flex-1 bg-nook-surface" testID="home-skeleton">
      <View className="px-6 pb-3 pt-14">
        <View className="h-12 flex-row items-center justify-between">
          <SkeletonCircle size={24} />
          <Skeleton width={72} height={22} borderRadius={6} />
          <SkeletonCircle size={24} />
        </View>
      </View>

      <View className="px-6">
        <Skeleton className="mb-3" height={146} borderRadius={24} width="100%" />
        <View className="mb-8 flex-row items-center justify-center">
          <SkeletonCircle size={6} className="mx-1" />
          <SkeletonCircle size={6} className="mx-1" />
          <SkeletonCircle size={6} className="mx-1" />
        </View>

        <View className="mb-4 flex-row items-center justify-between">
          <Skeleton width={120} height={20} borderRadius={6} />
          <Skeleton width={48} height={16} borderRadius={6} />
        </View>
        <View className="mb-8 flex-row">
          {[0, 1, 2].map(index => (
            <View key={index} className="mr-4">
              <Skeleton width={127} height={150} borderRadius={16} />
              <Skeleton className="mt-3" width={100} height={14} borderRadius={6} />
              <Skeleton className="mt-2" width={72} height={12} borderRadius={6} />
            </View>
          ))}
        </View>

        <Skeleton className="mb-4" width={110} height={20} borderRadius={6} />
        <View className="mb-8 flex-row justify-between">
          {[0, 1, 2, 3].map(index => (
            <View key={index} className="items-center">
              <SkeletonCircle size={64} />
              <Skeleton className="mt-2" width={56} height={12} borderRadius={6} />
            </View>
          ))}
        </View>

        <Skeleton className="mb-4" width={80} height={20} borderRadius={6} />
        <View className="flex-row">
          {[0, 1, 2].map(index => (
            <View key={index} className="mr-4">
              <Skeleton width={127} height={112} borderRadius={16} />
              <Skeleton className="mt-3" width={90} height={14} borderRadius={6} />
              <Skeleton className="mt-2" width={60} height={12} borderRadius={6} />
            </View>
          ))}
        </View>
      </View>
    </View>
  );
}

function BookCardSkeleton({ size = 'large' }: { size?: 'small' | 'large' }) {
  const width = size === 'large' ? 158 : 127;
  const coverHeight = size === 'large' ? 180 : 150;

  return (
    <View style={{ width }} className="mb-5">
      <Skeleton width={width} height={coverHeight} borderRadius={16} />
      <Skeleton className="mt-3" width={width * 0.85} height={14} borderRadius={6} />
      <Skeleton className="mt-2" width={width * 0.55} height={12} borderRadius={6} />
      <View className="mt-2 flex-row items-center justify-between">
        <Skeleton width={48} height={12} borderRadius={6} />
        <Skeleton width={36} height={12} borderRadius={6} />
      </View>
    </View>
  );
}

export function CategorySkeleton({ showTopBar = true }: { showTopBar?: boolean }) {
  return (
    <View className="flex-1 bg-nook-surface" testID="category-skeleton">
      {showTopBar ? (
        <View className="px-6 pb-3 pt-14">
          <View className="h-12 flex-row items-center justify-between">
            <SkeletonCircle size={24} />
            <Skeleton width={96} height={22} borderRadius={6} />
            <SkeletonCircle size={24} />
          </View>
        </View>
      ) : (
        <View className="h-2" />
      )}

      <View className="mb-1 flex-row px-6 pt-[14px] pb-2">
        {[56, 78, 92, 74, 88].map((width, index) => (
          <Skeleton key={index} className="mr-6" width={width} height={22} borderRadius={6} />
        ))}
      </View>

      <CategoryBookGridSkeleton />
    </View>
  );
}

export function CategoryBookGridSkeleton() {
  return (
    <View className="flex-row flex-wrap justify-between px-6 pt-4" testID="category-grid-skeleton">
      {[0, 1, 2, 3, 4, 5].map(index => (
        <BookCardSkeleton key={index} size="large" />
      ))}
    </View>
  );
}

export function CategoryLoadMoreSkeleton() {
  return (
    <View
      className="flex-row justify-between px-6 pt-2 pb-4"
      testID="category-load-more-skeleton">
      <BookCardSkeleton size="large" />
      <BookCardSkeleton size="large" />
    </View>
  );
}

export function BookDetailsSkeleton({ hideCover = false }: { hideCover?: boolean }) {
  return (
    <View
      className={hideCover ? undefined : 'flex-1 bg-nook-surface px-6 pt-3'}
      testID="book-details-skeleton">
      {hideCover ? null : (
        <View className="mb-4 items-center">
          <View className="mb-4 h-1.5 w-12 rounded-full bg-nook-border" />
          <Skeleton width={220} height={300} borderRadius={16} />
        </View>
      )}
      <View className="mb-3 flex-row items-start justify-between">
        <Skeleton width="70%" height={28} borderRadius={8} />
        <SkeletonCircle size={36} />
      </View>
      <Skeleton className="mb-4" width={96} height={28} borderRadius={8} />
      <Skeleton className="mb-2" width="100%" height={14} borderRadius={6} />
      <Skeleton className="mb-2" width="95%" height={14} borderRadius={6} />
      <Skeleton className="mb-8" width="80%" height={14} borderRadius={6} />
      <View className="mb-8 flex-row items-center justify-between">
        <Skeleton width={120} height={40} borderRadius={20} />
        <Skeleton width={88} height={28} borderRadius={8} />
      </View>
      {hideCover ? null : (
        <View className="mt-auto flex-row gap-3 pb-6">
          <Skeleton className="flex-1" height={48} borderRadius={24} width="58%" />
          <Skeleton height={48} borderRadius={24} width="38%" />
        </View>
      )}
    </View>
  );
}

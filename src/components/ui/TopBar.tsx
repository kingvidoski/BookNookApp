import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AppIcon } from '@/components/AppIcon';

type TopBarProps = {
  variant?: 'title' | 'browse' | 'home' | 'profile' | 'default';
  title?: string;
  onSearchPress?: () => void;
  onNotificationPress?: () => void;
  onBackPress?: () => void;
  showBack?: boolean;
  showSearch?: boolean;
  showNotification?: boolean;
  showNotificationDot?: boolean;
};

export function TopBar({
  variant = 'title',
  title,
  onSearchPress,
  onNotificationPress,
  onBackPress,
  showBack = false,
  showSearch,
  showNotification = true,
  showNotificationDot = false,
}: TopBarProps) {
  const insets = useSafeAreaInsets();

  const isHomeLike = variant === 'home' || (variant === 'title' && showSearch && !showBack);
  const shouldShowSearch = showSearch ?? isHomeLike;

  const resolvedTitle =
    title ??
    (variant === 'profile' ? 'Profile' : variant === 'browse' ? 'Category' : 'Home');

  return (
    <View
      className="bg-nook-surface px-6"
      style={{ paddingTop: insets.top + 8, paddingBottom: 12 }}
      testID="top-bar">
      <View className="h-12 flex-row items-center justify-between">
        {showBack ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Go back"
            className="h-10 w-10 items-center justify-center"
            onPress={onBackPress}
            testID="top-bar-back-button">
            <View style={{ transform: [{ rotate: '180deg' }] }}>
              <AppIcon name="chevron" size={20} />
            </View>
          </Pressable>
        ) : shouldShowSearch ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Search"
            className="h-10 w-10 items-center justify-center"
            onPress={onSearchPress}
            testID="open-search-button">
            <AppIcon name="search" size={24} />
          </Pressable>
        ) : (
          <View className="h-10 w-10" />
        )}

        <Text className="text-2xl font-bold text-nook-ink">{resolvedTitle}</Text>

        {showNotification ? (
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Notifications"
            className="h-10 w-10 items-center justify-center"
            onPress={onNotificationPress}
            testID="open-notifications-button">
            <AppIcon name="notification" size={24} />
            {showNotificationDot ? (
              <View className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-nook-danger" />
            ) : null}
          </Pressable>
        ) : (
          <View className="h-10 w-10" />
        )}
      </View>
    </View>
  );
}

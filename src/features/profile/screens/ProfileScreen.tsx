import React from 'react';
import { Image, Pressable, ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppIcon } from '@/components/AppIcon';
import { TopBar } from '@/components/ui/TopBar';
import type { ProfileStackParamList } from '@/navigation/types';
import type { AppIconName } from '@/theme/icons';
import { colors, layout } from '@/theme/tokens';
import { getPortraitImageUrl } from '@/utils/images';

type Props = NativeStackScreenProps<ProfileStackParamList, 'Profile'>;

const menuItems: {
  label: string;
  screen: keyof Omit<ProfileStackParamList, 'BookDetails' | 'Profile'>;
  icon: AppIconName;
}[] = [
  { label: 'My Account', screen: 'MyAccount', icon: 'profile' },
  { label: 'Address', screen: 'Address', icon: 'location' },
  { label: 'Offers & Promos', screen: 'Offers', icon: 'percent' },
  { label: 'Your Favorites', screen: 'Favorites', icon: 'heart' },
  { label: 'Order History', screen: 'OrderHistory', icon: 'document' },
  { label: 'Help Center', screen: 'HelpCenter', icon: 'chat' },
];

export function ProfileScreen({ navigation }: Props) {
  return (
    <View className="flex-1 bg-nook-surface" testID="profile-screen">
      <TopBar variant="title" title="Profile" showNotification={false} />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: layout.tabBarHeight + 24 }}>
        <View className="mx-6 border-b border-t border-nook-border py-5">
          <View className="flex-row items-center">
            <Image
              source={{ uri: getPortraitImageUrl('profile-john-doe', 160, 160) }}
              className="mr-4 h-16 w-16 rounded-full bg-nook-tint"
              accessibilityLabel="John Doe"
            />
            <View className="mr-3 flex-1">
              <Text className="text-base font-bold text-nook-ink">John Doe</Text>
              <Text className="mt-1 text-sm text-nook-muted">(+1) 234 567 890</Text>
            </View>
            <Pressable accessibilityRole="button" hitSlop={8} testID="profile-logout">
              <Text className="text-sm font-semibold text-nook-danger">Logout</Text>
            </Pressable>
          </View>
        </View>

        <View className="px-6 pt-4">
          {menuItems.map(item => (
            <Pressable
              key={item.screen}
              accessibilityRole="button"
              className="mb-1 flex-row items-center py-3.5"
              onPress={() => navigation.navigate(item.screen)}
              testID={`profile-menu-${item.screen}`}>
              <View
                className={`mr-4 h-11 w-11 items-center justify-center rounded-full ${
                  item.icon === 'percent' ? '' : 'bg-nook-tint'
                }`}>
                <AppIcon
                  name={item.icon}
                  size={item.icon === 'percent' ? 28 : 20}
                  color={colors.ink}
                />
              </View>
              <Text className="flex-1 text-base font-medium text-nook-ink">{item.label}</Text>
              <AppIcon name="chevron" size={16} color={colors.muted} />
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

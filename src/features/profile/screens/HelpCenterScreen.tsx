import React from 'react';
import { View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TopBar } from '@/components/ui/TopBar';
import type { ProfileStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<ProfileStackParamList, 'HelpCenter'>;

export function HelpCenterScreen({ navigation }: Props) {
  return (
    <View className="flex-1 bg-nook-surface">
      <TopBar
        variant="title"
        title="Help Center"
        showBack
        showNotification={false}
        onBackPress={() => navigation.goBack()}
      />
      <View className="px-6 pt-6">
        <View className="mb-4 rounded-2xl bg-nook-primary p-5">
          <Text className="text-lg font-bold text-white">How can we help?</Text>
          <Text className="mt-1 text-sm text-white/80">Reach out via email or chat support.</Text>
        </View>
        <View className="mb-4 rounded-2xl border border-nook-border p-4">
          <Text className="text-sm font-bold text-nook-ink">Email Support</Text>
          <Text className="mt-1 text-sm text-nook-muted">support@booknook.app</Text>
        </View>
        <View className="rounded-2xl border border-nook-border p-4">
          <Text className="text-sm font-bold text-nook-ink">Live Chat</Text>
          <Text className="mt-1 text-sm text-nook-muted">Available 9 AM - 6 PM WAT</Text>
        </View>
      </View>
    </View>
  );
}

import React from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { TopBar } from '@/components/ui/TopBar';
import type { ProfileStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<ProfileStackParamList, 'Address'>;

const addresses = [
  { id: '1', label: 'Home', line: '12 Admiralty Way, Lekki Phase 1, Lagos' },
  { id: '2', label: 'Work', line: '42 Adeola Odeku, Victoria Island, Lagos' },
];

export function AddressScreen({ navigation }: Props) {
  return (
    <View className="flex-1 bg-nook-surface">
      <TopBar
        variant="title"
        title="Address"
        showBack
        showNotification={false}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView className="px-6">
        {addresses.map(address => (
          <View key={address.id} className="mb-4 rounded-2xl border border-nook-border p-4">
            <Text className="text-sm font-bold text-nook-ink">{address.label}</Text>
            <Text className="mt-1 text-sm text-nook-muted">{address.line}</Text>
          </View>
        ))}
      </ScrollView>
    </View>
  );
}

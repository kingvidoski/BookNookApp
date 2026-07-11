import React from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { TopBar } from '@/components/ui/TopBar';
import type { ProfileStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<ProfileStackParamList, 'Offers'>;

const offers = [
  { id: '1', discount: '23% OFF', title: 'Weekend Reads' },
  { id: '2', discount: '50% OFF', title: 'Science Collection' },
  { id: '3', discount: '15% OFF', title: 'Romance Picks' },
  { id: '4', discount: '30% OFF', title: 'New Arrivals' },
  { id: '5', discount: '10% OFF', title: 'Member Reward' },
];

export function OffersScreen({ navigation }: Props) {
  return (
    <View className="flex-1 bg-nook-surface">
      <TopBar
        variant="title"
        title="Offers & Promos"
        showBack
        showNotification={false}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView className="px-6">
        <Text className="mb-4 text-sm text-nook-muted">You Have {offers.length} Coupons</Text>
        <View className="flex-row flex-wrap justify-between">
          {offers.map(offer => (
            <View
              key={offer.id}
              className="mb-4 w-[48%] rounded-2xl border border-nook-border bg-nook-tint p-4">
              <Text className="text-lg font-bold text-nook-primary">{offer.discount}</Text>
              <Text className="mt-1 text-sm text-nook-ink">{offer.title}</Text>
              <View className="mt-4">
                <PrimaryButton label="Claim" />
              </View>
            </View>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

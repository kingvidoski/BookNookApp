import React from 'react';
import { ScrollView, View } from 'react-native';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { VendorLogoCard } from '@/features/home/components/VendorLogoCard';
import { AnimatedReveal, homeReveal } from '@/features/home/components/AnimatedReveal';
import { vendorsFixture } from '@/features/home/data/vendors';

type Props = {
  onSeeAll: () => void;
};

export function HomeVendorsSection({ onSeeAll }: Props) {
  return (
    <AnimatedReveal delay={homeReveal.vendors}>
      <SectionHeader title="Best Vendors" onActionPress={onSeeAll} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-8"
        contentContainerStyle={{ paddingRight: 8 }}>
        {vendorsFixture.map(item => (
          <View key={item.id} className="mr-3">
            <VendorLogoCard vendor={item} width={132} height={68} />
          </View>
        ))}
      </ScrollView>
    </AnimatedReveal>
  );
}

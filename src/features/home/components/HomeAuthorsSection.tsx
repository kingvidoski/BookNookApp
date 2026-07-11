import React from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import { RemoteImage } from '@/components/RemoteImage';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { AnimatedReveal, homeReveal } from '@/features/home/components/AnimatedReveal';
import { authorsFixture } from '@/features/home/data/homeFixtures';
import { getPortraitImageUrl } from '@/utils/images';

export function HomeAuthorsSection() {
  return (
    <AnimatedReveal delay={homeReveal.authors}>
      <SectionHeader title="Authors" />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingRight: 8 }}>
        {authorsFixture.map(item => (
          <View key={item.name} className="mr-4 items-center" style={{ width: 127 }}>
            <RemoteImage
              uri={getPortraitImageUrl(`author-${item.name}`, 127, 112)}
              width={127}
              height={112}
              borderRadius={16}
              lazy
              testID={`author-photo-${item.name}`}
            />
            <Text className="mt-3 text-base font-semibold text-nook-ink">{item.name}</Text>
            <Text className="text-sm text-nook-muted">{item.role}</Text>
          </View>
        ))}
      </ScrollView>
    </AnimatedReveal>
  );
}

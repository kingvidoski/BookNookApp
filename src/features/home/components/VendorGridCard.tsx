import React, { memo } from 'react';
import { Pressable, useWindowDimensions, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { Vendor } from '@/features/home/data/vendors';
import { VendorLogo } from '@/features/home/components/VendorLogo';
import { layout } from '@/theme/tokens';

type VendorGridCardProps = {
  vendor: Vendor;
  onPress?: (vendorId: string) => void;
};

function StarRow({ rating }: { rating: number }) {
  return (
    <View className="mt-2 flex-row items-center justify-center">
      {Array.from({ length: 5 }).map((_, index) => {
        const filled = index < Math.round(rating);
        return (
          <Text
            key={index}
            className={`text-xs ${filled ? 'text-nook-star' : 'text-nook-border'}`}>
            ★
          </Text>
        );
      })}
    </View>
  );
}

function VendorGridCardComponent({ vendor, onPress }: VendorGridCardProps) {
  const { width: windowWidth } = useWindowDimensions();
  const itemWidth = (windowWidth - layout.screenPadding * 2) / 3;
  const cardWidth = itemWidth - 8;
  const cardHeight = 64;
  const logoWidth = Math.round(cardWidth * 0.58);
  const logoHeight = Math.round(cardHeight * 0.52);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={vendor.name}
      disabled={!onPress}
      onPress={() => onPress?.(vendor.id)}
      className="mb-5 items-center"
      style={{ width: itemWidth }}
      testID={`vendor-grid-card-${vendor.id}`}>
      <View
        className="items-center justify-center overflow-hidden rounded-2xl border border-nook-border bg-white px-2"
        style={{ width: cardWidth, height: cardHeight }}>
        <VendorLogo
          logo={vendor.logo}
          width={logoWidth}
          height={logoHeight}
          accessibilityLabel={vendor.name}
        />
      </View>
      <StarRow rating={vendor.rating} />
      <Text className="mt-1 px-1 text-center text-sm font-semibold text-nook-ink" numberOfLines={2}>
        {vendor.name}
      </Text>
    </Pressable>
  );
}

export const VendorGridCard = memo(VendorGridCardComponent);

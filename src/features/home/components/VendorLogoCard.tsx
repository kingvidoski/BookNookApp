import React, { memo } from 'react';
import { Pressable } from 'react-native';
import type { Vendor } from '@/features/home/data/vendors';
import { VendorLogo } from '@/features/home/components/VendorLogo';

type VendorLogoCardProps = {
  vendor: Vendor;
  size?: number;
  width?: number;
  height?: number;
  onPress?: (vendorId: string) => void;
};

function VendorLogoCardComponent({
  vendor,
  size = 96,
  width,
  height,
  onPress,
}: VendorLogoCardProps) {
  const cardWidth = width ?? Math.round(size * 1.35);
  const cardHeight = height ?? Math.round(size * 0.62);
  const logoWidth = Math.round(cardWidth * 0.58);
  const logoHeight = Math.round(cardHeight * 0.52);

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={vendor.name}
      disabled={!onPress}
      onPress={() => onPress?.(vendor.id)}
      className="items-center justify-center overflow-hidden rounded-2xl border border-nook-border bg-white px-2"
      style={{ width: cardWidth, height: cardHeight }}
      testID={`vendor-logo-card-${vendor.id}`}>
      <VendorLogo
        logo={vendor.logo}
        width={logoWidth}
        height={logoHeight}
        accessibilityLabel={vendor.name}
      />
    </Pressable>
  );
}

export const VendorLogoCard = memo(VendorLogoCardComponent);

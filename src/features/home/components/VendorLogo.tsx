import React, { memo } from 'react';
import { Image, type ImageSourcePropType, type StyleProp, type ImageStyle } from 'react-native';
import type { FC } from 'react';
import type { SvgProps } from 'react-native-svg';

export type VendorLogoSource = FC<SvgProps> | ImageSourcePropType;

type VendorLogoProps = {
  logo: VendorLogoSource;
  width: number;
  height: number;
  style?: StyleProp<ImageStyle>;
  accessibilityLabel?: string;
};

function isSvgComponent(logo: VendorLogoSource): logo is FC<SvgProps> {
  return typeof logo === 'function';
}

export const VendorLogo = memo(function VendorLogo({
  logo,
  width,
  height,
  style,
  accessibilityLabel,
}: VendorLogoProps) {
  if (isSvgComponent(logo)) {
    const SvgLogo = logo;
    return (
      <SvgLogo
        width={width}
        height={height}
        style={style}
        preserveAspectRatio="xMidYMid meet"
        accessibilityLabel={accessibilityLabel}
      />
    );
  }

  return (
    <Image
      source={logo}
      style={[{ width, height }, style]}
      resizeMode="contain"
      accessibilityLabel={accessibilityLabel}
    />
  );
});

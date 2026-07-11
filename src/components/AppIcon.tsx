import React from 'react';
import type { SvgProps } from 'react-native-svg';
import { icons, type AppIconName } from '@/theme/icons';
import { colors } from '@/theme/tokens';

type AppIconProps = SvgProps & {
  name: AppIconName;
  size?: number;
};

export function AppIcon({
  name,
  size = 24,
  color = colors.ink,
  width,
  height,
  ...rest
}: AppIconProps) {
  const Icon = icons[name];
  return (
    <Icon
      width={width ?? size}
      height={height ?? size}
      color={color}
      {...rest}
    />
  );
}

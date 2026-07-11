import React from 'react';
import {
  StyleSheet,
  Text as RNText,
  TextInput as RNTextInput,
  type TextInputProps,
  type TextProps,
  type TextStyle,
  type StyleProp,
} from 'react-native';
import { fontFamilyForWeight, fontWeightForClass, fonts } from '@/theme/typography';

function weightFromClassName(className?: string) {
  if (!className) return null;
  if (/\bfont-bold\b/.test(className)) return '700' as const;
  if (/\bfont-semibold\b/.test(className)) return '600' as const;
  if (/\bfont-medium\b/.test(className)) return '500' as const;
  if (/\bfont-normal\b/.test(className)) return '400' as const;
  return null;
}

function withAppFont(
  style: StyleProp<TextStyle> | undefined,
  className?: string,
): StyleProp<TextStyle> {
  const flat = StyleSheet.flatten(style) ?? {};
  const classWeight = weightFromClassName(className);
  const weight = fontWeightForClass(classWeight ?? (flat.fontWeight as never));

  return [
    style,
    {
      fontFamily: fontFamilyForWeight(weight),
      fontWeight: 'normal',
    },
  ];
}

type ClassNameProps = { className?: string };

export function Text({ style, className, ...rest }: TextProps & ClassNameProps) {
  return <RNText {...rest} className={className} style={withAppFont(style, className)} />;
}

export function TextInput({ style, className, ...rest }: TextInputProps & ClassNameProps) {
  return (
    <RNTextInput {...rest} className={className} style={withAppFont(style, className)} />
  );
}

export { fonts };

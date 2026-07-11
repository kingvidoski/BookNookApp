export const fonts = {
  regular: 'NunitoSans-Regular',
  medium: 'NunitoSans-Medium',
  semibold: 'NunitoSans-SemiBold',
  bold: 'NunitoSans-Bold',
  family: 'NunitoSans-Regular',
} as const;

export const fontWeightForClass = (
  weight?: '400' | '500' | '600' | '700' | 'normal' | 'medium' | 'semibold' | 'bold' | number,
): TextStyleWeight => {
  if (weight === '700' || weight === 'bold' || weight === 700) return '700';
  if (weight === '600' || weight === 'semibold' || weight === 600) return '600';
  if (weight === '500' || weight === 'medium' || weight === 500) return '500';
  return '400';
};

export const fontFamilyForWeight = (
  weight?: '400' | '500' | '600' | '700' | 'normal' | 'medium' | 'semibold' | 'bold' | number,
) => {
  if (weight === '700' || weight === 'bold' || weight === 700) return fonts.bold;
  if (weight === '600' || weight === 'semibold' || weight === 600) return fonts.semibold;
  if (weight === '500' || weight === 'medium' || weight === 500) return fonts.medium;
  return fonts.regular;
};

type TextStyleWeight = '400' | '500' | '600' | '700';

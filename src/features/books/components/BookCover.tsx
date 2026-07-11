import React, { memo, useState } from 'react';
import { View } from 'react-native';
import { Text } from '@/theme/FontText';
import { RemoteImage } from '@/components/RemoteImage';
import { layout } from '@/theme/tokens';

type BookCoverProps = {
  title: string;
  color: string;
  imageUrl?: string;
  size?: 'sm' | 'md' | 'lg' | 'small' | 'large' | 'hero';
  lazy?: boolean;
  fadeIn?: boolean;
};

const sizeMap = {
  sm: { width: 56, height: 80, text: 'text-[10px]', radius: 8 },
  md: { width: 80, height: 112, text: 'text-xs', radius: 10 },
  lg: { width: 128, height: 176, text: 'text-sm', radius: 12 },
  small: {
    width: layout.bookCardSmall.width,
    height: layout.bookCardSmall.height,
    text: 'text-xs',
    radius: 12,
  },
  large: {
    width: layout.bookCardLarge.width,
    height: layout.bookCardLarge.height,
    text: 'text-sm',
    radius: 12,
  },
  hero: { width: 220, height: 300, text: 'text-base', radius: 16 },
} as const;

function BookCoverFallback({
  title,
  color,
  dimensions,
  textClass,
  borderRadius,
}: {
  title: string;
  color: string;
  dimensions: { width: number; height: number };
  textClass: string;
  borderRadius: number;
}) {
  return (
    <View
      className="items-center justify-center px-3"
      style={{
        backgroundColor: color,
        width: dimensions.width,
        height: dimensions.height,
        borderRadius,
      }}>
      <Text className={`text-center font-bold text-white ${textClass}`} numberOfLines={4}>
        {title}
      </Text>
    </View>
  );
}

function BookCoverComponent({
  title,
  color,
  imageUrl,
  size = 'md',
  lazy = true,
  fadeIn = true,
}: BookCoverProps) {
  const dimensions = sizeMap[size];
  const [imageFailed, setImageFailed] = useState(false);

  if (!imageUrl || imageFailed) {
    return (
      <View testID="book-cover">
        <BookCoverFallback
          title={title}
          color={color}
          dimensions={dimensions}
          textClass={sizeMap[size].text}
          borderRadius={dimensions.radius}
        />
      </View>
    );
  }

  return (
    <View testID="book-cover">
      <RemoteImage
        uri={imageUrl}
        width={dimensions.width}
        height={dimensions.height}
        borderRadius={dimensions.radius}
        lazy={lazy}
        fadeIn={fadeIn}
        testID="book-cover-image"
        onError={() => setImageFailed(true)}
      />
    </View>
  );
}

export const BookCover = memo(BookCoverComponent);
export { sizeMap as bookCoverSizeMap };

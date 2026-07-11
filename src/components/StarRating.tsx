import React, { memo } from 'react';
import { View } from 'react-native';
import { Text } from '@/theme/FontText';

type StarRatingProps = {
  rating: number;
  maxStars?: number;
  size?: 'sm' | 'md';
  showValue?: boolean;
  testID?: string;
};

function StarRatingComponent({
  rating,
  maxStars = 5,
  size = 'md',
  showValue = true,
  testID = 'star-rating',
}: StarRatingProps) {
  const filled = Math.round(Math.min(Math.max(rating, 0), maxStars));
  const starClass = size === 'sm' ? 'text-sm' : 'text-base';
  const valueClass = size === 'sm' ? 'text-xs' : 'text-sm';

  return (
    <View className="flex-row items-center" testID={testID} accessibilityLabel={`Rating ${rating.toFixed(1)} out of ${maxStars}`}>
      {Array.from({ length: maxStars }, (_, index) => {
        const isFilled = index < filled;
        return (
          <Text
            key={index}
            className={`${starClass} ${isFilled ? 'text-nook-star' : 'text-nook-ink'}`}
            style={{ marginRight: index === maxStars - 1 ? 0 : 2 }}>
            ★
          </Text>
        );
      })}
      {showValue ? (
        <Text className={`ml-1.5 font-medium text-nook-ink ${valueClass}`}>
          ({rating.toFixed(1)})
        </Text>
      ) : null}
    </View>
  );
}

export const StarRating = memo(StarRatingComponent);

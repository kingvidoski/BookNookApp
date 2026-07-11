import React from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { PriceTag } from '@/components/PriceTag';
import { StarRating } from '@/components/StarRating';
import { VendorLogo } from '@/features/home/components/VendorLogo';
import type { Book } from '@/types';
import type { Vendor } from '@/features/home/data/vendors';

type Props = {
  book: Book;
  vendor: Vendor;
  isFavorite: boolean;
  quantity: number;
  isAdding: boolean;
  onToggleFavorite: () => void;
  onDecrement: () => void;
  onIncrement: () => void;
  onAddToCart: () => void;
};

export function BookDetailsInfo({
  book,
  vendor,
  isFavorite,
  quantity,
  isAdding,
  onToggleFavorite,
  onDecrement,
  onIncrement,
  onAddToCart,
}: Props) {
  return (
    <>
      <View className="mb-4 flex-row items-start justify-between">
        <View className="mr-4 flex-1">
          <Text className="text-2xl font-bold text-nook-ink">{book.title}</Text>
          <View className="mt-2 h-10 w-28 items-center justify-center overflow-hidden rounded-xl bg-nook-tint px-2">
            <VendorLogo logo={vendor.logo} width={100} height={32} accessibilityLabel={vendor.name} />
          </View>
          <View className="mt-3">
            <StarRating rating={book.rating} />
          </View>
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          accessibilityState={{ selected: isFavorite }}
          className="h-11 w-11 items-center justify-center rounded-full bg-nook-tint"
          onPress={onToggleFavorite}
          testID="favorite-button">
          <Text className={`text-2xl ${isFavorite ? 'text-nook-danger' : 'text-nook-ink'}`}>
            {isFavorite ? '♥' : '♡'}
          </Text>
        </Pressable>
      </View>

      <Text className="mb-6 text-base leading-6 text-nook-muted">{book.description}</Text>

      <View className="mb-8 flex-row items-center justify-between">
        <View className="h-11 flex-row items-center rounded-full bg-nook-tint px-2">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Decrease quantity"
            className="h-9 w-9 items-center justify-center rounded-full"
            onPress={onDecrement}
            testID="decrease-quantity">
            <Text className="text-lg font-bold text-nook-ink">−</Text>
          </Pressable>
          <Text className="mx-3 min-w-[20px] text-center text-base font-semibold text-nook-ink">
            {quantity}
          </Text>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Increase quantity"
            className="h-9 w-9 items-center justify-center rounded-full bg-nook-primary"
            onPress={onIncrement}
            testID="increase-quantity">
            <Text className="text-lg font-bold text-white">+</Text>
          </Pressable>
        </View>
        <PriceTag amount={book.price} currency={book.currency} className="text-xl font-bold text-nook-ink" />
      </View>

      <PrimaryButton label="Add to Cart" onPress={onAddToCart} disabled={isAdding} testID="add-to-cart-button" />
    </>
  );
}

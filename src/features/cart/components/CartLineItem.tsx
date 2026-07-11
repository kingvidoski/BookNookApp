import React, { memo } from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { CartItem } from '@/types';
import { PriceTag } from '@/components/PriceTag';
import { BookCover } from '@/features/books/components/BookCover';

type CartLineItemProps = {
  item: CartItem;
  onIncrease: (bookId: string) => void;
  onDecrease: (bookId: string) => void;
  onRemove: (bookId: string) => void;
};

function CartLineItemComponent({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}: CartLineItemProps) {
  return (
    <View
      className="mb-3 rounded-2xl border border-nook-border bg-nook-surface p-3"
      testID={`cart-line-item-${item.bookId}`}>
      <View className="flex-row">
        <BookCover
          title={item.title}
          color={item.coverColor}
          imageUrl={item.coverImageUrl}
          size="sm"
          lazy
        />
        <View className="ml-3 flex-1">
          <Text className="text-base font-semibold text-nook-ink" numberOfLines={2}>
            {item.title}
          </Text>
          <Text className="mt-1 text-sm text-nook-muted">{item.author}</Text>
          <PriceTag
            amount={item.price * item.quantity}
            currency={item.currency}
            className="mt-2 text-base font-semibold text-nook-ink"
          />
        </View>
      </View>

      <View className="mt-3 flex-row items-center justify-between">
        <View className="flex-row items-center">
          <Pressable
            accessibilityRole="button"
            className="h-9 w-9 items-center justify-center rounded-full bg-nook-tint"
            onPress={() => onDecrease(item.bookId)}
            testID={`decrease-quantity-${item.bookId}`}>
            <Text className="text-lg font-bold text-nook-ink">-</Text>
          </Pressable>
          <Text className="mx-4 text-base font-semibold text-nook-ink" testID={`quantity-${item.bookId}`}>
            {item.quantity}
          </Text>
          <Pressable
            accessibilityRole="button"
            className="h-9 w-9 items-center justify-center rounded-full bg-nook-tint"
            onPress={() => onIncrease(item.bookId)}
            testID={`increase-quantity-${item.bookId}`}>
            <Text className="text-lg font-bold text-nook-ink">+</Text>
          </Pressable>
        </View>

        <Pressable
          accessibilityRole="button"
          onPress={() => onRemove(item.bookId)}
          testID={`remove-item-${item.bookId}`}>
          <Text className="font-medium text-nook-danger">Remove</Text>
        </Pressable>
      </View>
    </View>
  );
}

export const CartLineItem = memo(CartLineItemComponent);

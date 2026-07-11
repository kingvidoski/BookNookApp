import React, { memo, useRef } from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { Book } from '@/types';
import { PriceTag } from '@/components/PriceTag';
import { BookCover } from '@/features/books/components/BookCover';
import type { CoverSourceLayout } from '@/features/books/sharedTransition';
import { layout } from '@/theme/tokens';

type BookCardProps = {
  book: Book;
  size?: 'small' | 'large';
  onPress: (book: Book, sourceLayout?: CoverSourceLayout) => void;
};

function BookCardComponent({ book, size = 'small', onPress }: BookCardProps) {
  const dimensions = size === 'large' ? layout.bookCardLarge : layout.bookCardSmall;
  const coverHostRef = useRef<View>(null);

  return (
    <Pressable
      accessibilityRole="button"
      onPress={() => {
        coverHostRef.current?.measureInWindow((x, y, width, height) => {
          onPress(book, { x, y, width, height });
        });
      }}
      style={{ width: dimensions.width }}
      testID={`book-card-${book.id}`}>
      <View ref={coverHostRef} collapsable={false}>
        <BookCover
          title={book.title}
          color={book.coverColor}
          imageUrl={book.coverImageUrl}
          size={size === 'large' ? 'large' : 'small'}
          lazy
        />
      </View>
      <Text className="mt-2 text-base font-semibold text-nook-ink" numberOfLines={2}>
        {book.title}
      </Text>
      <Text className="mt-1 text-sm text-nook-muted" numberOfLines={1}>
        {book.author}
      </Text>
      <View className="mt-2 flex-row items-center justify-between">
        <PriceTag amount={book.price} currency={book.currency} className="text-sm font-bold text-nook-ink" />
        <Text className="text-sm text-nook-muted">★ {book.rating.toFixed(1)}</Text>
      </View>
    </Pressable>
  );
}

export const BookCard = memo(BookCardComponent);

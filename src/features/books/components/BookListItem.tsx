import React, { memo, useRef } from 'react';
import { Pressable, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { Book } from '@/types';
import { PriceTag } from '@/components/PriceTag';
import { BookCover } from '@/features/books/components/BookCover';
import type { CoverSourceLayout } from '@/features/books/sharedTransition';

type BookListItemProps = {
  book: Book;
  onPress: (bookId: string, sourceLayout?: CoverSourceLayout) => void;
};

function BookListItemComponent({ book, onPress }: BookListItemProps) {
  const coverHostRef = useRef<View>(null);

  return (
    <Pressable
      accessibilityRole="button"
      className="mb-3 flex-row rounded-2xl border border-slate-200 bg-white p-3"
      onPress={() => {
        coverHostRef.current?.measureInWindow((x, y, width, height) => {
          onPress(book.id, { x, y, width, height });
        });
      }}
      testID={`book-list-item-${book.id}`}>
      <View ref={coverHostRef} collapsable={false}>
        <BookCover title={book.title} color={book.coverColor} imageUrl={book.coverImageUrl} size="md" />
      </View>
      <View className="ml-3 flex-1 justify-center">
        <Text className="text-base font-semibold text-slate-900" numberOfLines={2}>
          {book.title}
        </Text>
        <Text className="mt-1 text-sm text-slate-500">{book.author}</Text>
        <Text className="mt-1 text-xs uppercase tracking-wide text-blue-700">{book.genre}</Text>
        <View className="mt-2 flex-row items-center justify-between">
          <PriceTag amount={book.price} currency={book.currency} />
          <Text className="text-xs text-slate-500">★ {book.rating.toFixed(1)}</Text>
        </View>
      </View>
    </Pressable>
  );
}

export const BookListItem = memo(BookListItemComponent);

import React, { useMemo } from 'react';
import { FlatList, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { booksFixture } from '@/api/fixtures/books';
import { EmptyState } from '@/components/EmptyState';
import { TopBar } from '@/components/ui/TopBar';
import { BookCard } from '@/features/books/components/BookCard';
import { selectFavoriteIds } from '@/features/favorites/favoritesSlice';
import { openBookDetails } from '@/navigation/openBookDetails';
import { useAppSelector } from '@/store/hooks';
import type { ProfileStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<ProfileStackParamList, 'Favorites'>;

export function FavoritesScreen({ navigation }: Props) {
  const favoriteIds = useAppSelector(selectFavoriteIds);
  const favorites = useMemo(
    () => booksFixture.filter(book => favoriteIds.includes(book.id)),
    [favoriteIds],
  );

  return (
    <View className="flex-1 bg-nook-surface">
      <TopBar
        variant="title"
        title="Your Favorites"
        showBack
        showNotification={false}
        onBackPress={() => navigation.goBack()}
      />
      <FlatList
        data={favorites}
        keyExtractor={item => item.id}
        numColumns={2}
        columnWrapperStyle={
          favorites.length > 0 ? { justifyContent: 'space-between', paddingHorizontal: 24 } : undefined
        }
        contentContainerStyle={{ paddingTop: 20, paddingBottom: 24, flexGrow: 1 }}
        ListEmptyComponent={
          <EmptyState
            title="No favorites yet"
            message="Tap the heart on a book to save it here."
          />
        }
        renderItem={({ item }) => (
          <View className="mb-5">
            <BookCard
              book={item}
              size="large"
              onPress={(book, sourceLayout) => openBookDetails(navigation, book, sourceLayout)}
            />
          </View>
        )}
      />
    </View>
  );
}

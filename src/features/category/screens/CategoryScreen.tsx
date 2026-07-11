import React, { useEffect } from 'react';
import { FlatList, Platform, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AnimatedReveal, staggerDelay } from '@/components/AnimatedReveal';
import { EmptyState } from '@/components/EmptyState';
import { ErrorState } from '@/components/ErrorState';
import {
  CategoryBookGridSkeleton,
  CategoryLoadMoreSkeleton,
  CategorySkeleton,
} from '@/components/Skeleton';
import { TopBar } from '@/components/ui/TopBar';
import { BookCard } from '@/features/books/components/BookCard';
import { CategoryStickyHeader } from '@/features/category/components/CategoryStickyHeader';
import { useCategoryBooks } from '@/features/category/hooks/useCategoryBooks';
import type { CategoryStackParamList } from '@/navigation/types';
import { openBookDetails } from '@/navigation/openBookDetails';

type Props = NativeStackScreenProps<CategoryStackParamList, 'Category'>;

const usesNativeSearchTab = Platform.OS === 'ios';

export function CategoryScreen({ navigation, route }: Props) {
  const {
    books,
    status,
    error,
    listEpoch,
    trimmedSearch,
    activeCategory,
    setActiveCategory,
    setSearchQuery,
    clearSearch,
    loadBooks,
    onEndReached,
    hasLoadedOnceRef,
  } = useCategoryBooks(route.params?.q);

  useEffect(() => {
    if (!usesNativeSearchTab) return;
    navigation.setOptions({
      title: 'Category',
      headerSearchBarOptions: {
        placeholder: 'Search books, authors...',
        hideWhenScrolling: false,
        onChangeText: (event: { nativeEvent: { text: string } }) =>
          setSearchQuery(event.nativeEvent.text),
        onCancelButtonPress: clearSearch,
      },
    });
  }, [clearSearch, navigation, setSearchQuery]);

  if ((status === 'idle' || status === 'loading') && !hasLoadedOnceRef.current) {
    return <CategorySkeleton showTopBar={!usesNativeSearchTab} />;
  }

  if (status === 'failed' && books.length === 0) {
    return (
      <ErrorState
        message={error ?? 'Failed to load books.'}
        onRetry={() => loadBooks(1, false)}
      />
    );
  }

  return (
    <View className="flex-1 bg-nook-surface" testID="book-list">
      {!usesNativeSearchTab ? (
        <TopBar
          variant="title"
          title="Category"
          showSearch
          showNotificationDot
          onSearchPress={() => navigation.navigate('CategorySearch')}
          onNotificationPress={() =>
            navigation.getParent()?.navigate('HomeTab', { screen: 'Notifications' })
          }
        />
      ) : null}

      <CategoryStickyHeader
        trimmedSearch={trimmedSearch}
        activeCategory={activeCategory}
        onCategoryPress={setActiveCategory}
        onClearSearch={clearSearch}
      />

      <FlatList
        data={books}
        keyExtractor={item => item.id}
        extraData={listEpoch}
        numColumns={2}
        columnWrapperStyle={
          books.length > 0 ? { justifyContent: 'space-between', paddingHorizontal: 24 } : undefined
        }
        renderItem={({ item, index }) => (
          <AnimatedReveal
            key={`${item.id}-${listEpoch}`}
            delay={staggerDelay(index, 45, 8)}
            offsetY={12}
            duration={400}
            className="mb-5">
            <BookCard
              book={item}
              size="large"
              onPress={(book, sourceLayout) => openBookDetails(navigation, book, sourceLayout)}
            />
          </AnimatedReveal>
        )}
        ListEmptyComponent={
          status === 'loading' ? (
            <CategoryBookGridSkeleton />
          ) : (
            <EmptyState
              title="No books found"
              message={
                trimmedSearch ? 'Try a different search term.' : 'Try a different category filter.'
              }
            />
          )
        }
        ListFooterComponent={status === 'loadingMore' ? <CategoryLoadMoreSkeleton /> : null}
        onEndReached={onEndReached}
        onEndReachedThreshold={0.4}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

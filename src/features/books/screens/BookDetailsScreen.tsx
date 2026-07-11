import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import Animated from 'react-native-reanimated';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { ErrorState } from '@/components/ErrorState';
import { BookDetailsSkeleton } from '@/components/Skeleton';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { selectCartItemCount } from '@/features/cart/selectors';
import { FlyingBookCover } from '@/features/books/components/FlyingBookCover';
import { FloatingCartButton } from '@/features/books/components/FloatingCartButton';
import { getVendorForBook } from '@/features/books/utils/vendorForBook';
import { toggleFavorite } from '@/features/favorites/favoritesSlice';
import type { BookDetailsParams } from '@/navigation/types';
import { navigateToCart } from '@/navigation/navigateToCart';
import { useBookDetails } from '@/features/books/hooks/useBookDetails';
import { useFlyToCart } from '@/features/books/hooks/useFlyToCart';
import { useCoverEntrance } from '@/features/books/hooks/useCoverEntrance';
import { BookDetailsHero } from '@/features/books/components/BookDetailsHero';
import { BookDetailsInfo } from '@/features/books/components/BookDetailsInfo';
import { CoverEntranceOverlay } from '@/features/books/components/CoverEntranceOverlay';

type Props = NativeStackScreenProps<{ BookDetails: BookDetailsParams }, 'BookDetails'>;

export function BookDetailsScreen({ navigation, route }: Props) {
  const { bookId, title: previewTitle, coverColor, coverImageUrl, sourceLayout } = route.params;
  const insets = useSafeAreaInsets();
  const dispatch = useAppDispatch();
  const cartCount = useAppSelector(selectCartItemCount);
  const isFavorite = useAppSelector(state => state.favorites.bookIds.includes(bookId));
  const vendor = useMemo(() => getVendorForBook(bookId), [bookId]);

  const { book, status, error, retry } = useBookDetails(bookId);
  const fly = useFlyToCart(book);
  const entrance = useCoverEntrance(sourceLayout);

  const coverTitle = book?.title ?? previewTitle ?? 'Book';
  const coverTint = book?.coverColor ?? coverColor ?? '#C5CBD6';
  const coverUri = book?.coverImageUrl ?? coverImageUrl;
  const showPreviewCover = Boolean(previewTitle || coverImageUrl || book);
  const isLoading = status === 'loading' || status === 'idle';

  if (status === 'failed' && !book) {
    return <ErrorState message={error ?? 'Unable to load this book.'} onRetry={retry} />;
  }

  return (
    <View
      ref={entrance.screenRef}
      className="flex-1 bg-nook-surface"
      style={{ paddingBottom: Math.max(insets.bottom, 12) }}
      testID="book-details-screen"
      collapsable={false}>
      <Animated.View style={entrance.contentStyle}>
        <View className="items-center pb-1 pt-2">
          <View className="h-1.5 w-12 rounded-full bg-nook-border" />
        </View>
        <ScrollView
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 104, flexGrow: 1 }}>
          <BookDetailsHero
            coverRef={fly.coverRef}
            targetRef={entrance.targetRef}
            heroStyle={fly.heroStyle}
            title={coverTitle}
            color={coverTint}
            imageUrl={coverUri}
            show={showPreviewCover}
            hideWhileFlying={entrance.flying}
            onTargetLayout={entrance.startEntrance}
          />
          {isLoading || !book ? (
            <BookDetailsSkeleton hideCover />
          ) : (
            <BookDetailsInfo
              book={book}
              vendor={vendor}
              isFavorite={isFavorite}
              quantity={fly.quantity}
              isAdding={fly.isAdding}
              onToggleFavorite={() => dispatch(toggleFavorite(book.id))}
              onDecrement={() => fly.setQuantity(q => Math.max(1, q - 1))}
              onIncrement={() => fly.setQuantity(q => q + 1)}
              onAddToCart={fly.onAddToCart}
            />
          )}
        </ScrollView>
        {!isLoading && book ? (
          <View
            style={{
              position: 'absolute',
              right: 24,
              bottom: Math.max(insets.bottom, 16) + 8,
              zIndex: 100,
              elevation: 24,
            }}
            pointerEvents="box-none">
            <FloatingCartButton
              ref={fly.cartRef}
              count={cartCount}
              pulseKey={fly.pulseKey}
              onPress={() => navigateToCart(navigation)}
            />
          </View>
        ) : null}
      </Animated.View>
      {entrance.flying && showPreviewCover ? (
        <CoverEntranceOverlay
          style={entrance.overlayStyle}
          title={coverTitle}
          color={coverTint}
          imageUrl={coverUri}
        />
      ) : null}
      {fly.flyClones.map(clone => (
        <FlyingBookCover
          key={clone.id}
          title={clone.title}
          color={clone.color}
          imageUrl={clone.uri}
          startX={clone.startX}
          startY={clone.startY}
          endX={clone.endX}
          endY={clone.endY}
          delayMs={clone.delayMs}
          pathOffset={clone.index * 10}
          onComplete={() => fly.onFlyComplete(clone.id)}
        />
      ))}
    </View>
  );
}

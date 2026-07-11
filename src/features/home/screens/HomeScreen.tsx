import React, { useCallback, useMemo } from 'react';
import { Platform, ScrollView, View, useWindowDimensions } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { HomeSkeleton } from '@/components/Skeleton';
import { ErrorState } from '@/components/ErrorState';
import { TopBar } from '@/components/ui/TopBar';
import { HomePromoSection } from '@/features/home/components/HomePromoSection';
import { HomeBooksSection } from '@/features/home/components/HomeBooksSection';
import { HomeVendorsSection } from '@/features/home/components/HomeVendorsSection';
import { HomeAuthorsSection } from '@/features/home/components/HomeAuthorsSection';
import { useHomeBooks } from '@/features/home/hooks/useHomeBooks';
import { usePromoCarousel } from '@/features/home/hooks/usePromoCarousel';
import { promoCopy, type PromoSlide } from '@/features/home/data/homeFixtures';
import type { HomeStackParamList } from '@/navigation/types';
import { openBookDetails } from '@/navigation/openBookDetails';
import type { CoverSourceLayout } from '@/features/books/sharedTransition';
import { layout } from '@/theme/tokens';
import { getBookCoverImageUrl } from '@/utils/images';

type Props = NativeStackScreenProps<HomeStackParamList, 'Home'>;

export function HomeScreen({ navigation }: Props) {
  const { width: windowWidth } = useWindowDimensions();
  const carouselWidth = Math.max(windowWidth - layout.screenPadding * 2, layout.contentWidth);
  const { books, topOfWeek, status, error, loadBooks } = useHomeBooks();

  const promoSlides = useMemo<PromoSlide[]>(
    () =>
      promoCopy.map((copy, index) => {
        const book = books[index];
        return {
          id: `promo-${index}`,
          title: copy.title,
          subtitle: copy.subtitle,
          bookId: book?.id,
          coverUri:
            book?.coverImageUrl ??
            getBookCoverImageUrl(book?.id ?? `promo-fallback-${index}`, 120, 168),
        };
      }),
    [books],
  );

  const { promoIndex, carouselRef, onScrollBeginDrag, onScrollEnd, pageWidth } = usePromoCarousel(
    promoSlides,
    carouselWidth,
  );

  const openSearch = useCallback(
    () =>
      navigation.getParent()?.navigate(
        'CategoryTab',
        Platform.OS === 'ios' ? undefined : { screen: 'CategorySearch' },
      ),
    [navigation],
  );

  const openPromo = useCallback(
    (slide: PromoSlide, sourceLayout?: CoverSourceLayout) => {
      if (slide.bookId) {
        openBookDetails(
          navigation,
          { id: slide.bookId, coverImageUrl: slide.coverUri },
          sourceLayout,
        );
      }
    },
    [navigation],
  );

  if (status === 'loading') return <HomeSkeleton />;
  if (status === 'failed') return <ErrorState message={error ?? 'Failed to load home.'} onRetry={loadBooks} />;

  return (
    <View className="flex-1 bg-nook-surface" testID="home-screen">
      <TopBar
        variant="title"
        title="Home"
        showSearch
        showNotificationDot
        onSearchPress={openSearch}
        onNotificationPress={() => navigation.navigate('Notifications')}
      />
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: layout.tabBarHeight + 24 }}>
        <View className="px-6">
          <HomePromoSection
            slides={promoSlides}
            carouselWidth={carouselWidth}
            pageWidth={pageWidth}
            carouselRef={carouselRef}
            promoIndex={promoIndex}
            onScrollBeginDrag={onScrollBeginDrag}
            onScrollEnd={onScrollEnd}
            onPress={openPromo}
          />
          <HomeBooksSection
            books={topOfWeek}
            navigation={navigation}
            onSeeAll={() => navigation.getParent()?.navigate('CategoryTab')}
          />
          <HomeVendorsSection onSeeAll={() => navigation.navigate('Vendors')} />
          <HomeAuthorsSection />
        </View>
      </ScrollView>
    </View>
  );
}

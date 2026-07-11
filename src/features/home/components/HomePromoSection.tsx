import React, { useRef } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent } from 'react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import { PromoDot } from '@/components/PromoDot';
import { RemoteImage } from '@/components/RemoteImage';
import { AnimatedReveal, homeReveal } from '@/features/home/components/AnimatedReveal';
import type { PromoSlide } from '@/features/home/data/homeFixtures';
import type { CoverSourceLayout } from '@/features/books/sharedTransition';
import { PROMO_CAROUSEL_GAP } from '@/features/home/hooks/usePromoCarousel';
import { layout } from '@/theme/tokens';

type Props = {
  slides: PromoSlide[];
  carouselWidth: number;
  pageWidth: number;
  carouselRef: React.RefObject<ScrollView | null>;
  promoIndex: number;
  onScrollBeginDrag: () => void;
  onScrollEnd: (event: NativeSyntheticEvent<NativeScrollEvent>) => void;
  onPress: (slide: PromoSlide, sourceLayout?: CoverSourceLayout) => void;
};

function PromoSlideBanner({
  slide,
  carouselWidth,
  isLast,
  onPress,
}: {
  slide: PromoSlide;
  carouselWidth: number;
  isLast: boolean;
  onPress: (slide: PromoSlide, sourceLayout?: CoverSourceLayout) => void;
}) {
  const coverRef = useRef<View>(null);

  return (
    <Pressable
      accessibilityRole="button"
      className="flex-row items-center overflow-hidden rounded-3xl bg-[#F4F6FA] px-5 py-5"
      style={{
        width: carouselWidth,
        minHeight: layout.promoBanner.height,
        marginRight: isLast ? 0 : PROMO_CAROUSEL_GAP,
      }}
      onPress={() => {
        coverRef.current?.measureInWindow((x, y, width, height) => {
          onPress(slide, { x, y, width, height });
        });
      }}
      testID={`home-promo-banner-${slide.id}`}>
      <View className="mr-4 flex-1 justify-center">
        <Text className="text-3xl font-bold text-nook-ink">{slide.title}</Text>
        <Text className="mt-1 text-base text-nook-ink">{slide.subtitle}</Text>
        <View className="mt-5 self-start rounded-full bg-nook-primary px-5 py-2.5">
          <Text className="text-sm font-bold text-white">Order Now</Text>
        </View>
      </View>
      <View ref={coverRef} collapsable={false} testID={`home-promo-cover-${slide.id}`}>
        <RemoteImage
          uri={slide.coverUri}
          width={96}
          height={136}
          borderRadius={12}
          lazy={false}
          fadeIn={false}
        />
      </View>
    </Pressable>
  );
}

export function HomePromoSection({
  slides,
  carouselWidth,
  pageWidth,
  carouselRef,
  promoIndex,
  onScrollBeginDrag,
  onScrollEnd,
  onPress,
}: Props) {
  return (
    <AnimatedReveal delay={homeReveal.promo}>
      <ScrollView
        ref={carouselRef}
        horizontal
        decelerationRate="fast"
        snapToInterval={pageWidth}
        snapToAlignment="start"
        disableIntervalMomentum
        showsHorizontalScrollIndicator={false}
        onScrollBeginDrag={onScrollBeginDrag}
        onMomentumScrollEnd={onScrollEnd}
        onScrollEndDrag={onScrollEnd}
        className="mb-3"
        testID="home-promo-carousel">
        {slides.map((slide, index) => (
          <PromoSlideBanner
            key={slide.id}
            slide={slide}
            carouselWidth={carouselWidth}
            isLast={index === slides.length - 1}
            onPress={onPress}
          />
        ))}
      </ScrollView>
      <View className="mb-8 flex-row items-center justify-center">
        {slides.map((slide, index) => (
          <PromoDot key={slide.id} active={promoIndex === index} />
        ))}
      </View>
    </AnimatedReveal>
  );
}

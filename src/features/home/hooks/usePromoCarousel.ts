import { useCallback, useEffect, useRef, useState } from 'react';
import type { NativeScrollEvent, NativeSyntheticEvent, ScrollView } from 'react-native';
import type { PromoSlide } from '@/features/home/data/homeFixtures';

export const PROMO_CAROUSEL_GAP = 12;

export function usePromoCarousel(slides: PromoSlide[], carouselWidth: number) {
  const [promoIndex, setPromoIndex] = useState(0);
  const carouselRef = useRef<ScrollView>(null);
  const isDraggingRef = useRef(false);
  const pageWidth = carouselWidth + PROMO_CAROUSEL_GAP;

  useEffect(() => {
    if (slides.length < 2) return;
    const timer = setInterval(() => {
      if (isDraggingRef.current) return;
      setPromoIndex(current => {
        const next = (current + 1) % slides.length;
        carouselRef.current?.scrollTo({ x: next * pageWidth, animated: true });
        return next;
      });
    }, 4000);
    return () => clearInterval(timer);
  }, [pageWidth, slides.length]);

  const onScrollBeginDrag = useCallback(() => {
    isDraggingRef.current = true;
  }, []);

  const onScrollEnd = useCallback(
    (event: NativeSyntheticEvent<NativeScrollEvent>) => {
      isDraggingRef.current = false;
      const nextIndex = Math.round(event.nativeEvent.contentOffset.x / pageWidth);
      setPromoIndex(Math.min(Math.max(nextIndex, 0), slides.length - 1));
    },
    [pageWidth, slides.length],
  );

  return { promoIndex, carouselRef, onScrollBeginDrag, onScrollEnd, pageWidth };
}

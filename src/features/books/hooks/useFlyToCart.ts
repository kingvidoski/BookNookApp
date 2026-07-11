import { useCallback, useRef, useState } from 'react';
import { View } from 'react-native';
import {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useAppDispatch } from '@/store/hooks';
import { addToCart } from '@/features/cart/cartSlice';
import { FLY_STAGGER_MS } from '@/features/books/components/FlyingBookCover';
import type { Book } from '@/types';

const HERO = { width: 220, height: 300 } as const;

export type FlyClone = {
  id: string;
  index: number;
  delayMs: number;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
  uri?: string;
  color: string;
  title: string;
};

export function useFlyToCart(book: Book | null) {
  const dispatch = useAppDispatch();
  const [quantity, setQuantity] = useState(1);
  const [flyClones, setFlyClones] = useState<FlyClone[]>([]);
  const [pulseKey, setPulseKey] = useState(0);
  const [isAdding, setIsAdding] = useState(false);
  const pendingFliesRef = useRef(0);
  const coverRef = useRef<View>(null);
  const cartRef = useRef<View>(null);

  const heroOpacity = useSharedValue(1);
  const heroScale = useSharedValue(1);

  const heroStyle = useAnimatedStyle(() => ({
    opacity: heroOpacity.value,
    transform: [{ scale: heroScale.value }],
  }));

  const addOneToCart = useCallback(() => {
    if (!book) return;
    dispatch(
      addToCart({
        bookId: book.id,
        title: book.title,
        author: book.author,
        price: book.price,
        currency: book.currency,
        coverColor: book.coverColor,
        coverImageUrl: book.coverImageUrl,
      }),
    );
    setPulseKey(key => key + 1);
  }, [book, dispatch]);

  const onFlyComplete = useCallback(
    (cloneId: string) => {
      addOneToCart();
      setFlyClones(current => current.filter(clone => clone.id !== cloneId));
      pendingFliesRef.current = Math.max(0, pendingFliesRef.current - 1);
      if (pendingFliesRef.current === 0) setIsAdding(false);
    },
    [addOneToCart],
  );

  const onAddToCart = useCallback(() => {
    if (!book || isAdding || quantity < 1) return;
    coverRef.current?.measureInWindow((coverX, coverY) => {
      cartRef.current?.measureInWindow((cartX, cartY, cartW, cartH) => {
        const endX = cartX + cartW / 2 - HERO.width / 2;
        const endY = cartY + cartH / 2 - HERO.height / 2;
        const stamp = Date.now();
        const clones: FlyClone[] = Array.from({ length: quantity }, (_, index) => ({
          id: `${stamp}-${index}`,
          index,
          delayMs: index * FLY_STAGGER_MS,
          startX: coverX,
          startY: coverY,
          endX,
          endY,
          uri: book.coverImageUrl,
          color: book.coverColor,
          title: book.title,
        }));
        pendingFliesRef.current = clones.length;
        setIsAdding(true);
        setFlyClones(clones);
        setQuantity(1);
        heroOpacity.value = 0;
        heroScale.value = 0.78;
        heroOpacity.value = withDelay(
          180,
          withTiming(1, { duration: 440, easing: Easing.out(Easing.cubic) }),
        );
        heroScale.value = withDelay(180, withSpring(1, { damping: 13, stiffness: 150 }));
      });
    });
  }, [book, heroOpacity, heroScale, isAdding, quantity]);

  return { quantity, setQuantity, flyClones, pulseKey, isAdding, coverRef, cartRef, heroStyle, onFlyComplete, onAddToCart };
}

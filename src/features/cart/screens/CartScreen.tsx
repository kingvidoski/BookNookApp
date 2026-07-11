import React, { useCallback } from 'react';
import { FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-screens/experimental';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppIcon } from '@/components/AppIcon';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { TopBar } from '@/components/ui/TopBar';
import { PriceTag } from '@/components/PriceTag';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import type { CartStackParamList } from '@/navigation/types';
import { removeFromCart, setQuantity } from '@/features/cart/cartSlice';
import { CartLineItem } from '@/features/cart/components/CartLineItem';
import {
  selectCartCurrency,
  selectCartItems,
  selectCartSubtotal,
} from '@/features/cart/selectors';
import { colors } from '@/theme/tokens';

type Props = NativeStackScreenProps<CartStackParamList, 'Cart'>;

const screenStyle = { flex: 1, backgroundColor: colors.surface } as const;

export function CartScreen({ navigation }: Props) {
  const dispatch = useAppDispatch();
  const items = useAppSelector(selectCartItems);
  const subtotal = useAppSelector(selectCartSubtotal);
  const currency = useAppSelector(selectCartCurrency);

  const onIncrease = useCallback(
    (bookId: string) => {
      const item = items.find(cartItem => cartItem.bookId === bookId);
      if (!item) return;
      dispatch(setQuantity({ bookId, quantity: item.quantity + 1 }));
    },
    [dispatch, items],
  );

  const onDecrease = useCallback(
    (bookId: string) => {
      const item = items.find(cartItem => cartItem.bookId === bookId);
      if (!item) return;
      dispatch(setQuantity({ bookId, quantity: item.quantity - 1 }));
    },
    [dispatch, items],
  );

  const onRemove = useCallback(
    (bookId: string) => {
      dispatch(removeFromCart(bookId));
    },
    [dispatch],
  );

  if (!items.length) {
    return (
      <SafeAreaView
        edges={{ bottom: true }}
        insetType="interface"
        style={screenStyle}
        testID="cart-empty">
        <TopBar variant="title" title="Cart" showNotification={false} />
        <View className="flex-1 items-center justify-center px-8">
          <View className="mb-8 h-44 w-44 items-center justify-center rounded-full bg-nook-tint">
            <AppIcon name="cart" size={88} color={colors.muted} />
          </View>
          <Text className="mb-2 text-lg font-bold text-nook-ink">There is no products</Text>
          <Text className="mb-8 text-center text-sm text-nook-muted">
            Browse the catalog and add a few titles to get started.
          </Text>
          <View className="w-full">
            <PrimaryButton
              label="Browse books"
              onPress={() => navigation.getParent()?.navigate('CategoryTab')}
              testID="cart-browse-button"
            />
          </View>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView
      edges={{ bottom: true }}
      insetType="interface"
      style={screenStyle}
      testID="cart-screen">
      <TopBar variant="title" title="Cart" showNotification={false} />
      <FlatList
        data={items}
        keyExtractor={item => item.bookId}
        className="flex-1 px-6 pt-4"
        renderItem={({ item }) => (
          <CartLineItem
            item={item}
            onIncrease={onIncrease}
            onDecrease={onDecrease}
            onRemove={onRemove}
          />
        )}
        contentContainerStyle={{ paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
        testID="cart-list"
      />

      <View className="border-t border-nook-border bg-nook-surface px-6 pb-3 pt-4">
        <View className="mb-3 flex-row items-center justify-between">
          <Text className="text-sm text-nook-muted">Subtotal</Text>
          <PriceTag
            amount={subtotal}
            currency={currency}
            className="text-lg font-bold text-nook-ink"
          />
        </View>
        <PrimaryButton
          label="Proceed to checkout"
          onPress={() => navigation.navigate('Checkout')}
          testID="go-to-checkout-button"
        />
      </View>
    </SafeAreaView>
  );
}

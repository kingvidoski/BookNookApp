import React from 'react';
import { ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { TopBar } from '@/components/ui/TopBar';
import type { CartStackParamList } from '@/navigation/types';
import { useCheckout, SHIPPING_FEE } from '@/features/checkout/hooks/useCheckout';
import { CheckoutSummary } from '@/features/checkout/components/CheckoutSummary';

type Props = NativeStackScreenProps<CartStackParamList, 'Checkout'>;

export function CheckoutScreen({ navigation }: Props) {
  const checkout = useCheckout(navigation);

  if (!checkout.items.length) {
    return (
      <View className="flex-1 items-center justify-center bg-nook-surface px-6">
        <Text className="mb-2 text-xl font-semibold text-nook-ink">Nothing to checkout</Text>
        <PrimaryButton label="Browse books" onPress={() => navigation.navigate('Cart')} />
      </View>
    );
  }

  return (
    <View className="flex-1 bg-nook-surface">
      <TopBar
        variant="title"
        title="Confirm Order"
        showBack
        showNotification={false}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView className="px-6" contentContainerStyle={{ paddingBottom: 40 }}>
        <CheckoutSummary
          subtotal={checkout.subtotal}
          total={checkout.total}
          currency={checkout.currency}
          shippingFee={SHIPPING_FEE}
          customerName={checkout.customerName}
          setCustomerName={checkout.setCustomerName}
          email={checkout.email}
          setEmail={checkout.setEmail}
          error={checkout.error}
          canSubmit={checkout.canSubmit}
          submitting={checkout.submitting}
          onPlaceOrder={checkout.handleCheckout}
        />
      </ScrollView>
    </View>
  );
}

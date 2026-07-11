import React from 'react';
import { View } from 'react-native';
import { Text, TextInput } from '@/theme/FontText';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { PickerRow } from '@/components/ui/PickerRow';
import { AppIcon } from '@/components/AppIcon';
import { PriceTag } from '@/components/PriceTag';
import type { Book } from '@/types';

type Props = {
  subtotal: number;
  total: number;
  currency: Book['currency'];
  shippingFee: number;
  customerName: string;
  setCustomerName: (v: string) => void;
  email: string;
  setEmail: (v: string) => void;
  error: string | null;
  canSubmit: boolean;
  submitting: boolean;
  onPlaceOrder: () => void;
};

export function CheckoutSummary({
  subtotal,
  total,
  currency,
  shippingFee,
  customerName,
  setCustomerName,
  email,
  setEmail,
  error,
  canSubmit,
  submitting,
  onPlaceOrder,
}: Props) {
  return (
    <>
      <View className="mb-4 rounded-2xl border border-nook-border p-4">
        <Text className="mb-3 text-sm font-medium text-nook-ink">Address</Text>
        <Text className="text-sm font-bold text-nook-ink">12 Admiralty Way</Text>
        <Text className="mt-1 text-xs text-nook-muted">Lekki Phase 1, Lagos, Nigeria</Text>
      </View>

      <View className="mb-4 rounded-2xl border border-nook-border p-4">
        <Text className="mb-3 text-sm font-medium text-nook-ink">Summary</Text>
        <View className="mb-2 flex-row items-center justify-between">
          <Text className="text-sm text-nook-muted">Price</Text>
          <PriceTag amount={subtotal} currency={currency} className="text-sm text-nook-ink" />
        </View>
        <View className="mb-2 flex-row items-center justify-between">
          <Text className="text-sm text-nook-muted">Shipping</Text>
          <PriceTag amount={shippingFee} currency={currency} className="text-sm text-nook-ink" />
        </View>
        <View className="mt-2 flex-row items-center justify-between border-t border-nook-border pt-3">
          <Text className="text-sm font-bold text-nook-ink">Total</Text>
          <PriceTag amount={total} currency={currency} className="text-base font-bold text-nook-ink" />
        </View>
      </View>

      <PickerRow
        label="Date & time"
        value="Today, 2:00 PM - 4:00 PM"
        icon={<AppIcon name="calendar" size={20} />}
      />
      <PickerRow
        label="Payment"
        value="Cash on delivery"
        icon={<AppIcon name="payment" size={20} />}
      />

      <View className="mb-4 rounded-2xl border border-nook-border p-4">
        <Text className="mb-3 text-sm font-medium text-nook-ink">Customer details</Text>
        <Text className="mb-1 text-xs text-nook-muted">Full name</Text>
        <TextInput
          value={customerName}
          onChangeText={setCustomerName}
          placeholder="Ada Lovelace"
          placeholderTextColor="#A6A6A6"
          className="mb-3 rounded-xl border border-nook-border px-3 py-3 text-base text-nook-ink"
          testID="checkout-name-input"
        />
        <Text className="mb-1 text-xs text-nook-muted">Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="ada@example.com"
          placeholderTextColor="#A6A6A6"
          keyboardType="email-address"
          autoCapitalize="none"
          className="rounded-xl border border-nook-border px-3 py-3 text-base text-nook-ink"
          testID="checkout-email-input"
        />
      </View>

      {error ? (
        <Text className="mb-3 text-sm text-nook-danger" testID="checkout-error">
          {error}
        </Text>
      ) : null}

      <PrimaryButton
        label="Place Order"
        disabled={!canSubmit}
        loading={submitting}
        onPress={onPlaceOrder}
        testID="place-order-button"
      />
    </>
  );
}

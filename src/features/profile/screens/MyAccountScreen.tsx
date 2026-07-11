import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import { Text, TextInput } from '@/theme/FontText';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { PrimaryButton } from '@/components/ui/PrimaryButton';
import { TopBar } from '@/components/ui/TopBar';
import type { ProfileStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<ProfileStackParamList, 'MyAccount'>;

export function MyAccountScreen({ navigation }: Props) {
  const [name, setName] = useState('John Doe');
  const [email, setEmail] = useState('john@example.com');
  const [phone, setPhone] = useState('+234 801 234 5678');

  return (
    <View className="flex-1 bg-nook-surface">
      <TopBar
        variant="title"
        title="My Account"
        showBack
        showNotification={false}
        onBackPress={() => navigation.goBack()}
      />
      <ScrollView className="px-6">
        <View className="mb-6 items-center">
          <View className="h-20 w-20 items-center justify-center rounded-full bg-nook-tint">
            <Text className="text-2xl font-bold text-nook-primary">JD</Text>
          </View>
          <Text className="mt-3 text-sm text-nook-primary">Change Picture</Text>
        </View>
        {[
          { label: 'Name', value: name, onChange: setName },
          { label: 'Email', value: email, onChange: setEmail },
          { label: 'Phone', value: phone, onChange: setPhone },
        ].map(field => (
          <View key={field.label} className="mb-4">
            <Text className="mb-1 text-xs text-nook-muted">{field.label}</Text>
            <TextInput
              value={field.value}
              onChangeText={field.onChange}
              className="rounded-xl border border-nook-border px-3 py-3 text-base text-nook-ink"
            />
          </View>
        ))}
        <PrimaryButton label="Save" />
      </ScrollView>
    </View>
  );
}

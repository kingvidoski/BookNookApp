import React, { useCallback, useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Text, TextInput } from '@/theme/FontText';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { AppIcon } from '@/components/AppIcon';
import type { CategoryStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<CategoryStackParamList, 'CategorySearch'>;

const recentSearches = ['Quiet Bookstore', 'Ada Okonkwo', 'Fiction', 'Atomic'];

export function CategorySearchScreen({ navigation }: Props) {
  const insets = useSafeAreaInsets();
  const [query, setQuery] = useState('');

  const submitSearch = useCallback(
    (value: string) => {
      const trimmed = value.trim();
      if (!trimmed) return;
      navigation.navigate('Category', { q: trimmed });
    },
    [navigation],
  );

  return (
    <View className="flex-1 bg-nook-surface" testID="category-search-screen">
      <View
        className="flex-row items-center px-6"
        style={{ paddingTop: insets.top + 8, gap: 12 }}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Go back"
          className="h-12 w-10 items-center justify-center"
          onPress={() => navigation.goBack()}
          testID="category-search-back">
          <View style={{ transform: [{ rotate: '180deg' }] }}>
            <AppIcon name="chevron" size={20} />
          </View>
        </Pressable>
        <TextInput
          value={query}
          onChangeText={setQuery}
          placeholder="Search books..."
          placeholderTextColor="#A6A6A6"
          autoFocus
          returnKeyType="search"
          onSubmitEditing={() => submitSearch(query)}
          className="h-12 flex-1 rounded-2xl border border-nook-border px-4 text-base text-nook-ink"
          testID="book-search-input"
        />
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Search"
          disabled={!query.trim()}
          onPress={() => submitSearch(query)}
          className="h-12 items-center justify-center px-1"
          testID="category-search-submit">
          <Text
            className={`text-base font-semibold ${
              query.trim() ? 'text-nook-ink' : 'text-nook-muted'
            }`}>
            Search
          </Text>
        </Pressable>
      </View>
      <ScrollView className="px-6 pt-6" keyboardShouldPersistTaps="handled">
        <Text className="mb-4 text-sm font-medium text-nook-ink">Recent Searches</Text>
        {recentSearches.map(item => (
          <Pressable
            key={item}
            accessibilityRole="button"
            className="border-b border-nook-border py-4"
            onPress={() => submitSearch(item)}>
            <Text className="text-sm text-nook-muted">{item}</Text>
          </Pressable>
        ))}
      </ScrollView>
    </View>
  );
}

import React from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { Text } from '@/theme/FontText';
import { CategoryChip } from '@/components/ui/CategoryChip';
import { categoryFilters } from '@/theme/tokens';

type Props = {
  trimmedSearch: string;
  activeCategory: string;
  onCategoryPress: (id: string) => void;
  onClearSearch: () => void;
};

export function CategoryStickyHeader({
  trimmedSearch,
  activeCategory,
  onCategoryPress,
  onClearSearch,
}: Props) {
  if (trimmedSearch) {
    return (
      <View className="flex-row items-center px-6 pb-2 pt-3">
        <Text className="mr-3 flex-1 text-sm text-nook-muted" numberOfLines={1}>
          Results for "{trimmedSearch}"
        </Text>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Clear search"
          hitSlop={10}
          onPress={onClearSearch}
          testID="category-clear-search">
          <Text className="text-sm font-semibold text-nook-ink">Clear</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      style={{ flexGrow: 0 }}
      className="px-6"
      contentContainerStyle={{
        paddingTop: 14,
        paddingBottom: 10,
        paddingRight: 16,
        alignItems: 'center',
      }}>
      {categoryFilters.map(filter => (
        <CategoryChip
          key={filter.id}
          label={filter.label}
          active={activeCategory === filter.id}
          onPress={() => onCategoryPress(filter.id)}
        />
      ))}
    </ScrollView>
  );
}

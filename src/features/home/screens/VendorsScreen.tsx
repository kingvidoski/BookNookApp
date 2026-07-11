import React, { useMemo, useState } from 'react';
import { FlatList, Platform, ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { CategoryChip } from '@/components/ui/CategoryChip';
import { TopBar } from '@/components/ui/TopBar';
import { VendorGridCard } from '@/features/home/components/VendorGridCard';
import { vendorCategoryFilters, vendorsFixture } from '@/features/home/data/vendors';
import type { HomeStackParamList } from '@/navigation/types';

type Props = NativeStackScreenProps<HomeStackParamList, 'Vendors'>;

export function VendorsScreen({ navigation }: Props) {
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const vendors = useMemo(() => {
    if (activeCategory === 'all') return vendorsFixture;
    const offset = vendorCategoryFilters.findIndex(filter => filter.id === activeCategory);
    return vendorsFixture.filter((_, index) => index % Math.max(offset, 1) === 0);
  }, [activeCategory]);

  return (
    <View className="flex-1 bg-nook-surface" testID="vendors-screen">
      <TopBar
        variant="title"
        title="Vendors"
        showBack
        showSearch
        showNotification={false}
        onBackPress={() => navigation.goBack()}
        onSearchPress={() =>
          navigation.getParent()?.navigate(
            'CategoryTab',
            Platform.OS === 'ios' ? undefined : { screen: 'CategorySearch' },
          )
        }
      />

      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={{ flexGrow: 0 }}
        className="px-6"
        contentContainerStyle={{
          paddingTop: 12,
          paddingBottom: 10,
          paddingRight: 16,
          alignItems: 'center',
        }}>
        {vendorCategoryFilters.map(filter => (
          <CategoryChip
            key={filter.id}
            label={filter.label}
            active={activeCategory === filter.id}
            onPress={() => setActiveCategory(filter.id)}
          />
        ))}
      </ScrollView>

      <FlatList
        data={vendors}
        keyExtractor={item => item.id}
        numColumns={3}
        columnWrapperStyle={{ paddingHorizontal: 24 }}
        renderItem={({ item }) => <VendorGridCard vendor={item} />}
        contentContainerStyle={{ paddingTop: 8, paddingBottom: 24 }}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

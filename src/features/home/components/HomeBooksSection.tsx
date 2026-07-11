import React from 'react';
import { ScrollView, View } from 'react-native';
import type { NavigationProp, ParamListBase } from '@react-navigation/native';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { BookCard } from '@/features/books/components/BookCard';
import { AnimatedReveal, homeReveal } from '@/features/home/components/AnimatedReveal';
import { openBookDetails } from '@/navigation/openBookDetails';
import type { Book } from '@/types';

type Props = {
  books: Book[];
  navigation: NavigationProp<ParamListBase>;
  onSeeAll: () => void;
};

export function HomeBooksSection({ books, navigation, onSeeAll }: Props) {
  return (
    <AnimatedReveal delay={homeReveal.topOfWeek}>
      <SectionHeader title="Top of Week" onActionPress={onSeeAll} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mb-8"
        contentContainerStyle={{ paddingRight: 8 }}>
        {books.map(item => (
          <View key={item.id} className="mr-4">
            <BookCard
              book={item}
              size="small"
              onPress={(book, sourceLayout) => openBookDetails(navigation, book, sourceLayout)}
            />
          </View>
        ))}
      </ScrollView>
    </AnimatedReveal>
  );
}

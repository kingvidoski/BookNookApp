import type { NavigationProp, ParamListBase } from '@react-navigation/native';
import type { CoverSourceLayout } from '@/features/books/sharedTransition';
import type { BookDetailsParams } from '@/navigation/types';

type BookPreview = {
  id: string;
  title?: string;
  coverColor?: string;
  coverImageUrl?: string;
};

export function openBookDetails(
  navigation: NavigationProp<ParamListBase>,
  book: BookPreview | string,
  sourceLayout?: CoverSourceLayout,
) {
  const params: BookDetailsParams =
    typeof book === 'string'
      ? { bookId: book, sourceLayout }
      : {
          bookId: book.id,
          title: book.title,
          coverColor: book.coverColor,
          coverImageUrl: book.coverImageUrl,
          sourceLayout,
        };

  (navigation as NavigationProp<{ BookDetails: BookDetailsParams }>).navigate(
    'BookDetails',
    params,
  );
}

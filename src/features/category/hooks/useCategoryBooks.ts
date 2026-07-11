import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getBooks } from '@/api';
import type { Book } from '@/types';

const PAGE_SIZE = 10;

type Status = 'idle' | 'loading' | 'loadingMore' | 'succeeded' | 'failed';

export function useCategoryBooks(routeQuery?: string) {
  const [books, setBooks] = useState<Book[]>([]);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(true);
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState<string | null>(null);
  const [listEpoch, setListEpoch] = useState(0);
  const requestIdRef = useRef(0);
  const hasLoadedOnceRef = useRef(false);
  const appliedRouteQueryRef = useRef<string | null>(null);

  const trimmedSearch = searchQuery.trim();

  const listQuery = useMemo(() => {
    if (trimmedSearch) return trimmedSearch;
    return activeCategory === 'all' ? '' : activeCategory;
  }, [activeCategory, trimmedSearch]);

  const clearSearch = useCallback(() => {
    appliedRouteQueryRef.current = null;
    setSearchQuery('');
    setActiveCategory('all');
  }, []);

  useEffect(() => {
    const incoming = routeQuery?.trim();
    if (!incoming || incoming === appliedRouteQueryRef.current) return;
    appliedRouteQueryRef.current = incoming;
    setSearchQuery(incoming);
    setActiveCategory('all');
  }, [routeQuery]);

  const loadBooks = useCallback(
    async (nextPage: number, append: boolean) => {
      const requestId = ++requestIdRef.current;
      setStatus(append ? 'loadingMore' : 'loading');
      setError(null);
      if (!append) {
        setBooks([]);
        setHasMore(true);
      }
      try {
        const response = await getBooks({ page: nextPage, limit: PAGE_SIZE, q: listQuery });
        if (requestId !== requestIdRef.current) return;
        setBooks(current => (append ? [...current, ...response.data] : response.data));
        setPage(response.page);
        setHasMore(response.hasMore);
        setStatus('succeeded');
        hasLoadedOnceRef.current = true;
        if (!append) setListEpoch(v => v + 1);
      } catch (err) {
        if (requestId !== requestIdRef.current) return;
        setStatus('failed');
        setError(err instanceof Error ? err.message : 'Failed to load books.');
      }
    },
    [listQuery],
  );

  useEffect(() => {
    loadBooks(1, false);
  }, [loadBooks]);

  const onEndReached = useCallback(() => {
    if (!hasMore || status === 'loading' || status === 'loadingMore') return;
    loadBooks(page + 1, true);
  }, [hasMore, loadBooks, page, status]);

  return {
    books,
    status,
    error,
    listEpoch,
    trimmedSearch,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    clearSearch,
    loadBooks,
    onEndReached,
    hasLoadedOnceRef,
  };
}

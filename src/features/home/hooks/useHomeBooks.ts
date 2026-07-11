import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getBooks } from '@/api';
import type { Book } from '@/types';

export function useHomeBooks() {
  const [books, setBooks] = useState<Book[]>([]);
  const [status, setStatus] = useState<'loading' | 'succeeded' | 'failed'>('loading');
  const [error, setError] = useState<string | null>(null);
  const requestIdRef = useRef(0);

  const loadBooks = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setStatus('loading');
    setError(null);
    try {
      const response = await getBooks({ page: 1, limit: 12, q: '' });
      if (requestId !== requestIdRef.current) return;
      setBooks(response.data);
      setStatus('succeeded');
    } catch (err) {
      if (requestId !== requestIdRef.current) return;
      setStatus('failed');
      setError(err instanceof Error ? err.message : 'Failed to load books.');
    }
  }, []);

  useEffect(() => {
    loadBooks();
  }, [loadBooks]);

  const topOfWeek = useMemo(() => books.slice(0, 3), [books]);

  return { books, topOfWeek, status, error, loadBooks };
}

import { useCallback, useEffect, useRef, useState } from 'react';
import { getBookById } from '@/api';
import type { Book, RequestStatus } from '@/types';

export function useBookDetails(bookId: string) {
  const [book, setBook] = useState<Book | null>(null);
  const [status, setStatus] = useState<RequestStatus>('idle');
  const [error, setError] = useState<string | null>(null);
  const requestIdRef = useRef(0);

  const fetchBook = useCallback(async () => {
    const requestId = ++requestIdRef.current;
    setStatus('loading');
    setError(null);
    try {
      const response = await getBookById(bookId);
      if (requestId !== requestIdRef.current) return;
      setBook(response);
      setStatus('succeeded');
    } catch (err) {
      if (requestId !== requestIdRef.current) return;
      setBook(null);
      setStatus('failed');
      setError(err instanceof Error ? err.message : 'Failed to load book details.');
    }
  }, [bookId]);

  useEffect(() => {
    fetchBook();
    return () => {
      requestIdRef.current += 1;
    };
  }, [fetchBook]);

  return { book, status, error, retry: fetchBook };
}

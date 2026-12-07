import { useCallback, useEffect, useRef, useState } from 'react';

export interface InfiniteScrollResult<T> {
  items: T[];
  loading: boolean;
  hasMore: boolean;
  error: string | null;
  sentinelRef: React.RefObject<HTMLDivElement | null>;
}

export interface InfiniteScrollPage<T> {
  items: T[];
  hasMore: boolean;
}

export type InfiniteScrollFetcher<T> = (page: number) => Promise<InfiniteScrollPage<T>>;

export function useInfiniteScroll<T>(fetcher: InfiniteScrollFetcher<T>): InfiniteScrollResult<T> {
  const sentinelRef = useRef<HTMLDivElement | null>(null);
  const pageRef = useRef(0);
  const loadingRef = useRef(false);
  // Bumped on every reset and unmount: answers from an older run are ignored.
  const generationRef = useRef(0);
  const [items, setItems] = useState<T[]>([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadPage = useCallback(
    async (pageNumber: number): Promise<void> => {
      if (loadingRef.current) {
        return;
      }

      const generation = generationRef.current;
      loadingRef.current = true;
      setLoading(true);
      setError(null);

      try {
        const page = await fetcher(pageNumber);

        if (generation !== generationRef.current) {
          return;
        }

        pageRef.current = pageNumber;
        setItems((currentItems) => (pageNumber === 1 ? page.items : [...currentItems, ...page.items]));
        setHasMore(page.hasMore);
      } catch (reason: unknown) {
        if (generation !== generationRef.current) {
          return;
        }

        setError(reason instanceof Error ? reason.message : 'Unknown error');
      } finally {
        if (generation === generationRef.current) {
          loadingRef.current = false;
          setLoading(false);
        }
      }
    },
    [fetcher],
  );

  useEffect(() => {
    generationRef.current += 1;
    loadingRef.current = false;
    void loadPage(1);

    return () => {
      generationRef.current += 1;
      loadingRef.current = false;
    };
  }, [loadPage]);

  // The observer is created again after every load: if the sentinel is still
  // visible (the list is short), its first callback loads the next page.
  useEffect(() => {
    const sentinel = sentinelRef.current;

    if (!sentinel || !hasMore || loading) {
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries[0]?.isIntersecting) {
        void loadPage(pageRef.current + 1);
      }
    });

    observer.observe(sentinel);

    return () => {
      observer.disconnect();
    };
  }, [hasMore, loading, loadPage]);

  return {
    items,
    loading,
    hasMore,
    error,
    sentinelRef,
  };
}

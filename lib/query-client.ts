import { QueryClient } from '@tanstack/react-query';

/**
 * Shared QueryClient instance used throughout the app.
 *
 * Configures sensible defaults:
 * - Stale time: 5 minutes (data stays "fresh" for 5 min before refetch).
 * - GC time: 30 minutes (unused cache entries are garbage-collected).
 * - Retry: 2 automatic retries on failure.
 * - Refetch on window focus: disabled by default (enable per-query if needed).
 */
export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 1000 * 60 * 5,
      gcTime: 1000 * 60 * 30,
      retry: 2,
      refetchOnWindowFocus: false,
    },
    mutations: {
      retry: 0,
    },
  },
});

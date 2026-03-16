import { useQuery } from '@tanstack/react-query';
import api from '@/lib/api';
import { UserSchema, type User } from '@/types';

/**
 * Fetches the currently authenticated user's profile from the API.
 *
 * - Validates the response with Zod before returning.
 * - Automatically cached and de-duplicated by TanStack Query.
 * - `enabled` is set to `true` by default; pass `false` when the user
 *   is not yet authenticated to prevent unnecessary 401 requests.
 */
async function fetchCurrentUser(): Promise<User> {
  const { data } = await api.get('/auth/me');
  // Validate the API response at runtime
  return UserSchema.parse(data);
}

export function useUser(enabled = true) {
  return useQuery<User>({
    queryKey: ['user', 'me'],
    queryFn: fetchCurrentUser,
    enabled,
  });
}

/**
 * Fetches a user by their ID.
 */
async function fetchUserById(userId: string): Promise<User> {
  const { data } = await api.get(`/users/${userId}`);
  return UserSchema.parse(data);
}

export function useUserById(userId: string, enabled = true) {
  return useQuery<User>({
    queryKey: ['user', userId],
    queryFn: () => fetchUserById(userId),
    enabled: !!userId && enabled,
  });
}

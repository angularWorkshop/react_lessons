import { useAppStore } from '../store/app-store';

// Plain functions, not components: read the store with getState(), never with hooks.
export function authHeaders(): Record<string, string> {
  const { token } = useAppStore.getState();
  return token ? { Authorization: `Bearer ${token}` } : {};
}

export function handleUnauthorized(status: number): void {
  if (status === 401) {
    useAppStore.getState().logout();
  }
}

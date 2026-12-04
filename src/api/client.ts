// TODO: import useAppStore and read the token with useAppStore.getState() (hooks do not work here).

export function authHeaders(): Record<string, string> {
  // TODO: { Authorization: `Bearer <token>` } when signed in, {} otherwise
  return {};
}

export function handleUnauthorized(_status: number): void {
  // TODO: on 401 call logout() from the store
}

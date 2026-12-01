import { useCallback, useMemo } from "react";
import { useAuth as useOidcAuth } from "react-oidc-context";

/**
 * Thin wrapper over react-oidc-context so the rest of the app
 * talks to one small, stable auth surface.
 */
export function useAuth() {
  const auth = useOidcAuth();

  const signin = useCallback(() => auth.signinRedirect(), [auth]);

  const signout = useCallback(async () => {
    // Local sign-out: clears the stored user/session for this app.
    await auth.removeUser();
  }, [auth]);

  return useMemo(
    () => ({
      isAuthenticated: auth.isAuthenticated,
      isLoading: auth.isLoading,
      error: auth.error ?? null,
      user: auth.user ?? null,
      signin,
      signout,
    }),
    [auth.isAuthenticated, auth.isLoading, auth.error, auth.user, signin, signout],
  );
}

export function useUser() {
  const { user } = useOidcAuth();
  return user?.profile ?? null;
}

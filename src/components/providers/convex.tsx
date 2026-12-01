import { useCallback, useMemo } from "react";
import {
  ConvexProvider as PlainConvexProvider,
  ConvexProviderWithAuth,
  ConvexReactClient,
} from "convex/react";
import { useAuth as useOidcAuth } from "react-oidc-context";
import { authEnabled, convexEnabled } from "@/lib/config";

// Only create a client when a backend URL was supplied at build time.
// Without one, the site runs as a plain static site (no connection attempts).
const convex = convexEnabled
  ? new ConvexReactClient(import.meta.env.VITE_CONVEX_URL as string)
  : null;

/**
 * Bridges the OIDC session into Convex. Convex validates the ID token
 * against the provider configured in convex/auth.config.ts.
 */
function useAuthForConvex() {
  const { isLoading, isAuthenticated, user } = useOidcAuth();
  const idToken = user?.id_token ?? null;

  const fetchAccessToken = useCallback(
    async (_args: { forceRefreshToken: boolean }) => idToken,
    [idToken],
  );

  return useMemo(
    () => ({
      isLoading,
      isAuthenticated: isAuthenticated && idToken !== null,
      fetchAccessToken,
    }),
    [isLoading, isAuthenticated, idToken, fetchAccessToken],
  );
}

export function ConvexProvider({ children }: { children: React.ReactNode }) {
  if (!convex) return <>{children}</>;
  if (!authEnabled) {
    return <PlainConvexProvider client={convex}>{children}</PlainConvexProvider>;
  }
  return (
    <ConvexProviderWithAuth client={convex} useAuth={useAuthForConvex}>
      {children}
    </ConvexProviderWithAuth>
  );
}

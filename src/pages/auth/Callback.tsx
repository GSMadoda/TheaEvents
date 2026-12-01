import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth as useOidcAuth } from "react-oidc-context";
import { useConvexAuth, useMutation } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { Spinner } from "@/components/ui/spinner.tsx";
import { Button } from "@/components/ui/button.tsx";

/**
 * Landing page for the OIDC redirect. react-oidc-context processes the
 * code/state params automatically; this page waits for the backend session,
 * syncs the user record, then sends the visitor home.
 */
export default function AuthCallback() {
  const navigate = useNavigate();
  const auth = useOidcAuth();
  const { isAuthenticated: isConvexAuthenticated } = useConvexAuth();
  const updateCurrentUser = useMutation(api.users.updateCurrentUser);

  const [error, setError] = useState<string | null>(null);
  const hasSynced = useRef(false);

  const navigateHome = useCallback(
    () => navigate("/", { replace: true }),
    [navigate],
  );

  // Surface sign-in failures from the OIDC flow
  useEffect(() => {
    if (auth.error) {
      setError(auth.error.message);
    }
  }, [auth.error]);

  // Someone landed here without auth params (e.g. typed the URL) — send them home
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const hasAuthParams =
      params.has("code") || params.has("state") || params.has("error");
    if (!hasAuthParams && !auth.isLoading && !auth.isAuthenticated) {
      navigateHome();
    }
  }, [auth.isLoading, auth.isAuthenticated, navigateHome]);

  // Once Convex accepts the session, sync the user record and go home
  useEffect(() => {
    if (isConvexAuthenticated && !hasSynced.current) {
      hasSynced.current = true;
      updateCurrentUser()
        .then(navigateHome)
        .catch((err: unknown) => {
          setError(err instanceof Error ? err.message : "Failed to sync user");
        });
    }
  }, [isConvexAuthenticated, updateCurrentUser, navigateHome]);

  const retry = useCallback(() => {
    setError(null);
    void auth.signinRedirect();
  }, [auth]);

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center h-svh gap-6 px-4">
        <div className="flex flex-col items-center gap-2 text-center">
          <p className="text-destructive font-medium">Something went wrong</p>
          <p className="text-sm text-muted-foreground max-w-md">{error}</p>
        </div>
        <div className="flex gap-3">
          <Button variant="secondary" onClick={navigateHome}>
            Return home
          </Button>
          <Button onClick={retry}>Try again</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center h-svh gap-4">
      <Spinner className="size-8" />
      <p className="text-sm text-muted-foreground">Loading...</p>
    </div>
  );
}

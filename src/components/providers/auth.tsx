import { AuthProvider as OidcAuthProvider } from "react-oidc-context";
import { WebStorageStateStore } from "oidc-client-ts";
import { authEnabled } from "@/lib/config";

// Standard OIDC settings for the admin sign-in flow.
// Values come from .env.local — see .env.example for the full list.
const oidcConfig = {
  authority: import.meta.env.VITE_OIDC_AUTHORITY!,
  client_id: import.meta.env.VITE_OIDC_CLIENT_ID!,
  redirect_uri:
    import.meta.env.VITE_OIDC_REDIRECT_URI ??
    `${window.location.origin}/auth/callback`,
  response_type: import.meta.env.VITE_OIDC_RESPONSE_TYPE ?? "code",
  scope: import.meta.env.VITE_OIDC_SCOPE ?? "openid profile email offline_access",
  prompt: import.meta.env.VITE_OIDC_PROMPT ?? "select_account",
  // Keep the session across page reloads
  userStore: new WebStorageStateStore({ store: window.localStorage }),
  // Strip the code/state params from the URL once the redirect is processed
  onSigninCallback: () => {
    window.history.replaceState({}, document.title, window.location.pathname);
  },
};

export function AuthProvider({ children }: { children: React.ReactNode }) {
  // No sign-in configured for this build: skip the provider entirely.
  if (!authEnabled) return <>{children}</>;
  return <OidcAuthProvider {...oidcConfig}>{children}</OidcAuthProvider>;
}

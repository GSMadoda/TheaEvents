// Which optional backend features are switched on for this build.
// Values are baked in at build time from .env.local (or GitHub secrets).
// With none set, the public site still works fully: quote requests go to WhatsApp.
export const convexEnabled = Boolean(import.meta.env.VITE_CONVEX_URL);
export const authEnabled = Boolean(
  import.meta.env.VITE_OIDC_AUTHORITY && import.meta.env.VITE_OIDC_CLIENT_ID,
);
// The /admin dashboard needs both the database and sign-in.
export const adminEnabled = convexEnabled && authEnabled;

import { createAuthClient } from "better-auth/react";
import { jwtClient } from "better-auth/client/plugins";

// No explicit baseURL: the client talks to the same origin that served the
// page, so this works on localhost, preview URLs, and production without
// relying on a server-only env var (BETTER_AUTH_URL is not exposed to the
// browser).
export const authClient = createAuthClient({
  plugins: [jwtClient()],
});

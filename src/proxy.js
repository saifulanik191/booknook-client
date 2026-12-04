import { NextResponse } from "next/server";

// Better Auth uses a `__Secure-` prefix on HTTPS and no prefix on HTTP.
const SESSION_COOKIE_NAMES = [
  "__Secure-better-auth.session_token",
  "better-auth.session_token",
];

// Protect private pages before they are rendered.
//
// Only the presence of the session cookie is checked here. Verifying the
// session against MongoDB in the proxy made every navigation depend on a
// database connection, and an intermittent Mongo error would redirect
// signed-in users back to /login. The pages themselves call useSession(),
// and every backend request verifies the JWT, so a stale/forged cookie
// cannot read or change any data.
export function proxy(request) {
  const hasSessionCookie = SESSION_COOKIE_NAMES.some((name) =>
    request.cookies.has(name),
  );

  if (!hasSessionCookie) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request) { ... }

export const config = {
  // Book detail pages stay public; only the user's own pages need a session.
  matcher: ["/add-book", "/my-books", "/my-borrows"],
};

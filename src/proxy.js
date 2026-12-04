import { NextResponse } from "next/server";
import { auth } from "./lib/auth";

// Protect private pages before they are rendered.
export async function proxy(request) {
  const session = await auth.api.getSession({
    headers: request.headers,
  });

  if (!session?.user) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return NextResponse.next();
}

// Alternatively, you can use a default export:
// export default function proxy(request) { ... }

export const config = {
  matcher: ["/add-book", "/my-books", "/my-borrows", "/all-books/:path"],
};

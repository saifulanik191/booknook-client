"use client";

import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "All Books", href: "/books" },
  { name: "Add Book", href: "/add-book", private: true },
  { name: "My Books", href: "/my-books", private: true },
  { name: "My Borrows", href: "/my-borrows", private: true },
];

export default function FooterQuickLinks() {
  const { data: session } = authClient.useSession();
  const user = session?.user;

  // Private links are only shown to signed-in users.
  const links = quickLinks.filter((link) => !link.private || user);

  return (
    <ul className="space-y-3">
      {links.map((link) => (
        <li key={link.name}>
          <Link
            href={link.href}
            className="text-sm text-gray-400 transition-colors hover:text-amber-500"
          >
            {link.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

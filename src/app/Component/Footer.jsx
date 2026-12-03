import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

async function getCopyrightYear() {
  "use cache";
  return new Date().getFullYear();
}

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "All Books", href: "/books" },
  { name: "Add Book", href: "/add-book" },
  { name: "My Books", href: "/my-books" },
  { name: "My Borrows", href: "/my-borrows" },
];

const exploreLinks = [
  { name: "Fiction", href: "/books?category=fiction" },
  { name: "Science", href: "/books?category=science" },
  { name: "Technology", href: "/books?category=technology" },
  { name: "History", href: "/books?category=history" },
  { name: "Biography", href: "/books?category=biography" },
];

export default async function Footer() {
  const year = await getCopyrightYear();

  return (
    <footer className="bg-[#1C1917] text-gray-300">
      {/* Main Footer */}
      <div className="page-shell pb-12 pt-16">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Section */}
          <div>
            <Link href="/" className="mb-5 inline-flex items-center gap-2">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600 text-xl font-bold text-white">
                B
              </div>

              <span className="text-2xl font-bold text-white">
                Book<span className="text-amber-500">Nook</span>
              </span>
            </Link>

            <p className="max-w-xs text-sm leading-7 text-gray-400">
              Your little corner of endless stories. Discover, borrow, and share
              books that inspire your imagination.
            </p>

            <div className="mt-6">
              <p className="mb-3 text-sm font-semibold text-white">Follow us</p>

              <div className="flex gap-4 text-sm">
                <a
                  href="https://facebook.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-amber-500"
                >
                  Facebook
                </a>

                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-amber-500"
                >
                  Instagram
                </a>

                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="transition-colors hover:text-amber-500"
                >
                  LinkedIn
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Quick Links
            </h3>

            <ul className="space-y-3">
              {quickLinks.map((link) => (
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
          </div>

          {/* Explore Categories */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-white">
              Explore Books
            </h3>

            <ul className="space-y-3">
              {exploreLinks.map((link) => (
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
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="mb-4 text-lg font-semibold text-white">
              Stay in the Loop
            </h3>

            <p className="mb-5 text-sm leading-7 text-gray-400">
              Get updates about new arrivals, popular reads, and everything
              happening at BookNook.
            </p>

            <form className="flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
              <Input
                type="email"
                placeholder="Enter your email"
                className="border-gray-700 bg-[#292524] text-white placeholder:text-gray-500"
                required
              />

              <Button
                type="submit"
                className="bg-amber-600 text-white hover:bg-amber-700"
              >
                Subscribe
              </Button>
            </form>

            <p className="mt-3 text-xs text-gray-500">
              We respect your privacy. No spam, ever.
            </p>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="mt-14 border-t border-gray-800 pt-8">
          <div className="flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:text-left">
            <p className="text-sm text-gray-500">
              © {year} BookNook. All rights reserved.
            </p>

            <div className="flex gap-6 text-sm text-gray-500">
              <Link href="/privacy-policy" className="hover:text-amber-500">
                Privacy Policy
              </Link>

              <Link href="/terms" className="hover:text-amber-500">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

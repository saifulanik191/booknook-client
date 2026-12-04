"use client";

import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { authClient } from "@/lib/auth-client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  Popover,
  PopoverContent,
  PopoverDescription,
  PopoverHeader,
  PopoverTitle,
  PopoverTrigger,
} from "@/components/ui/popover";
import ModeToggle from "./ModeToggle";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "All Books", href: "/all-books" },
  { name: "Add Book", href: "/add-book", private: true },
  { name: "My Books", href: "/my-books", private: true },
  { name: "My Borrows", href: "/my-borrows", private: true },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const { data: session } = authClient.useSession();
  const user = session?.user;

  // Private links are only shown to signed-in users.
  const links = navLinks.filter((link) => !link.private || user);

  const handleSignOut = () => {
    authClient.signOut();
  };

  return (
    <nav className="w-full border-b bg-white dark:border-[#2C4636] dark:bg-[#13211A]">
      <div className="page-shell flex h-20 items-center justify-between">
        {/* Logo and Brand */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-amber-600 text-xl font-bold text-white">
            B
          </div>

          <span className="text-2xl font-bold tracking-tight text-gray-900 dark:text-[#F5F1E8]">
            Book<span className="text-amber-600">Nook</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-7 lg:flex">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-600 transition-colors hover:text-amber-600 dark:text-[#B9C4B4] dark:hover:text-amber-500"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Auth Buttons */}
        <div className="hidden items-center gap-3 lg:flex">
          <ModeToggle />
          {user ? (
            <Popover>
              {/* Fixed Popover Trigger */}
              <PopoverTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon"
                    className="rounded-full"
                  />
                }
              >
                <Avatar>
                  <AvatarImage referrerPolicy="no-referrer" src={user.image} />
                  <AvatarFallback>{user.name?.charAt(0)}</AvatarFallback>
                </Avatar>
              </PopoverTrigger>

              <PopoverContent>
                <PopoverHeader>
                  <PopoverTitle>{user.name}</PopoverTitle>

                  <PopoverDescription>{user.email}</PopoverDescription>

                  <Button
                    onClick={handleSignOut}
                    variant="destructive"
                    className="mt-1"
                  >
                    Sign Out
                  </Button>
                </PopoverHeader>
              </PopoverContent>
            </Popover>
          ) : (
            <>
              <Button
                variant="ghost"
                nativeButton={false}
                render={<Link href="/login" />}
              >
                Login
              </Button>

              <Button
                nativeButton={false}
                render={<Link href="/register" />}
                className="bg-amber-600 text-white hover:bg-amber-700"
              >
                Register
              </Button>
            </>
          )}
        </div>

        {/* Mobile Navigation */}
        <div className="lg:hidden">
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger render={<Button variant="outline" size="sm" />}>
              Menu
            </SheetTrigger>

            <SheetContent side="right" className="w-[280px]">
              <div className="mt-8 flex flex-col gap-6">
                {/* Mobile Brand */}
                <Link
                  href="/"
                  onClick={() => setOpen(false)}
                  className="text-2xl font-bold"
                >
                  Book<span className="text-amber-600">Nook</span>
                </Link>

                {/* Mobile Links */}
                <div className="flex flex-col gap-4">
                  {links.map((link) => (
                    <Link
                      key={link.name}
                      href={link.href}
                      onClick={() => setOpen(false)}
                      className="text-sm font-medium text-gray-600 transition-colors hover:text-amber-600 dark:text-[#B9C4B4] dark:hover:text-amber-500"
                    >
                      {link.name}
                    </Link>
                  ))}
                </div>

                {/* Mobile Auth Buttons */}
                <div className="flex flex-col gap-3 border-t pt-5">
                  {user ? (
                    <>
                      <div className="px-1">
                        <p className="text-sm font-medium">{user.name}</p>
                        <p className="text-xs text-gray-500">{user.email}</p>
                      </div>

                      <Button
                        onClick={() => {
                          handleSignOut();
                          setOpen(false);
                        }}
                        variant="destructive"
                      >
                        Sign Out
                      </Button>
                    </>
                  ) : (
                    <>
                      <Button
                        variant="outline"
                        nativeButton={false}
                        render={<Link href="/login" />}
                      >
                        Login
                      </Button>

                      <Button
                        nativeButton={false}
                        render={<Link href="/register" />}
                        className="bg-amber-600 text-white hover:bg-amber-700"
                      >
                        Register
                      </Button>
                    </>
                  )}
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}

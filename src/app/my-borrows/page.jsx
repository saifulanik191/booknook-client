"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";

import BorrowCard from "@/app/Component/BorrowCard";
import PageLoader from "@/app/Component/PageLoader";
import {
  Table,
  TableBody,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

const API_URL = "http://localhost:8000";

const MyBorrowsPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [result, setResult] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [returningId, setReturningId] = useState(null);

  useEffect(() => {
    if (!user?.email) return;

    let ignore = false;

    fetch(`${API_URL}/my-borrows?email=${encodeURIComponent(user.email)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load your borrowed books.");
        return res.json();
      })
      .then((borrows) => {
        if (ignore) return;
        setResult({
          email: user.email,
          borrows: Array.isArray(borrows) ? borrows : [],
          error: "",
        });
      })
      .catch((error) => {
        if (ignore) return;
        setResult({
          email: user.email,
          borrows: [],
          error: error.message || "Could not load your borrowed books.",
        });
      });

    return () => {
      ignore = true;
    };
  }, [user?.email, reloadKey]);

  const hasLoaded = Boolean(user?.email) && result?.email === user?.email;
  const borrows = hasLoaded ? result.borrows : [];
  const loadError = hasLoaded ? result.error : "";
  const isLoading = Boolean(user?.email) && !hasLoaded;

  const handleRetry = () => {
    setResult(null);
    setReloadKey((key) => key + 1);
  };

  const handleReturn = async (borrow) => {
    if (!user?.email) return;

    setReturningId(borrow._id);

    try {
      const res = await fetch(`${API_URL}/return-book/${borrow._id}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email: user.email }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Could not return the book.");
      }

      setResult((previous) => {
        if (!previous || previous.email !== user.email) return previous;

        return {
          ...previous,
          borrows: previous.borrows.filter((item) => item._id !== borrow._id),
        };
      });

      toast.add({
        type: "success",
        title: "Book returned",
        description: `"${borrow.title}" is back on the shelf.`,
      });
    } catch (error) {
      toast.add({
        type: "error",
        title: "Something went wrong",
        description: error.message || "Could not return the book.",
      });
    } finally {
      setReturningId(null);
    }
  };

  return (
    <main className="flex-1 bg-[#F7F3EA] text-[#22392C] dark:bg-[#172820] dark:text-[#E9E4D8]">
      <section className="page-shell py-10 sm:py-12 lg:py-16">
        {/* Page header */}
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#C26246]" />
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C675A] dark:text-[#A4C3AC]">
                In your hands
              </p>
            </div>

            <h1 className="mt-5 max-w-[620px] font-display text-[clamp(2.3rem,3.8vw,3.3rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#1E3A2C] dark:text-[#F5F1E8]">
              The books you&apos;re{" "}
              <span className="italic text-[#C26246] dark:text-[#D98A64]">
                borrowing.
              </span>
            </h1>

            <p className="mt-4 max-w-[480px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              Every title you&apos;ve borrowed lives here. Return a book when
              you&apos;re ready to pass it on.
            </p>
          </div>

          <Link
            href="/all-books"
            className="inline-flex h-10 w-fit items-center border border-[#D8D2C4] px-4 text-[12.5px] font-medium text-[#22392C] transition-colors hover:border-[#22392C] hover:bg-[#F6F1E7] dark:border-[#3A5747] dark:text-[#E9E4D8] dark:hover:border-[#F4F1E7] dark:hover:bg-[#2A4436]"
          >
            Browse the shelves
          </Link>
        </div>

        {/* Content */}
        {isPending ? (
          <PageLoader label="Opening your borrows" />
        ) : !user ? (
          <div className="mt-9 border border-dashed border-[#D8D2C4] bg-[#FFFDF6] px-6 py-16 text-center dark:border-[#34503F] dark:bg-[#20372B] lg:mt-11">
            <BookOpen
              className="mx-auto size-9 text-[#8FA36A] dark:text-[#A4C3AC]"
              strokeWidth={1.3}
              aria-hidden="true"
            />
            <h2 className="mt-4 font-display text-[24px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
              Sign in to see your borrows.
            </h2>
            <p className="mx-auto mt-2 max-w-[380px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              The books you borrow will show up here once you&apos;re signed in.
            </p>
            <Link
              href="/login"
              className="mt-6 inline-flex h-11 items-center bg-[#22392C] px-6 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6]"
            >
              Login
            </Link>
          </div>
        ) : isLoading ? (
          <PageLoader label="Gathering your borrowed books" />
        ) : loadError ? (
          <div className="mt-9 border border-[#E9C9C1] bg-[#FFFDF6] px-6 py-12 text-center dark:border-[#6B3A2E] dark:bg-[#20372B] lg:mt-11">
            <h2 className="font-display text-[22px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
              We couldn&apos;t open your borrows.
            </h2>
            <p className="mx-auto mt-2 max-w-[360px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              {loadError}
            </p>
            <button
              type="button"
              onClick={handleRetry}
              className="mt-6 inline-flex h-10 items-center border border-[#D8D2C4] px-5 text-[13px] font-medium text-[#22392C] transition-colors hover:border-[#22392C] hover:bg-[#F6F1E7] dark:border-[#3A5747] dark:text-[#E9E4D8] dark:hover:border-[#F4F1E7] dark:hover:bg-[#2A4436]"
            >
              Try again
            </button>
          </div>
        ) : borrows.length === 0 ? (
          <div className="mt-9 border border-dashed border-[#D8D2C4] bg-[#FFFDF6] px-6 py-16 text-center dark:border-[#34503F] dark:bg-[#20372B] lg:mt-11">
            <BookOpen
              className="mx-auto size-9 text-[#8FA36A] dark:text-[#A4C3AC]"
              strokeWidth={1.3}
              aria-hidden="true"
            />
            <h2 className="mt-4 font-display text-[24px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
              No borrowed books right now.
            </h2>
            <p className="mx-auto mt-2 max-w-[380px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              Find a title on the shelves and borrow it — it will show up right
              here.
            </p>
            <Link
              href="/all-books"
              className="mt-6 inline-flex h-11 items-center bg-[#22392C] px-6 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6]"
            >
              Find your next read
            </Link>
          </div>
        ) : (
          <>
            <p className="mt-8 flex items-center gap-2.5 text-[11px] tracking-[0.06em] text-[#5C675A] dark:text-[#A4C3AC]">
              <span className="size-1.5 shrink-0 rounded-full bg-[#8FA36A]" />
              {borrows.length} {borrows.length === 1 ? "book" : "books"}{" "}
              borrowed
            </p>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#E5DECD] bg-[#FFFDF6] dark:border-[#34503F] dark:bg-[#20372B]">
              <Table className="min-w-[760px]">
                <TableHeader>
                  <TableRow className="border-[#E5DECD] hover:bg-transparent dark:border-[#34503F]">
                    <TableHead className="px-4 py-3.5 text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6">
                      Image
                    </TableHead>
                    <TableHead className="px-4 py-3.5 text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6">
                      Title
                    </TableHead>
                    <TableHead className="px-4 py-3.5 text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6">
                      Borrow Date
                    </TableHead>
                    <TableHead className="px-4 py-3.5 text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6">
                      Return Date
                    </TableHead>
                    <TableHead className="px-4 py-3.5 text-right text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6">
                      Action
                    </TableHead>
                  </TableRow>
                </TableHeader>

                <TableBody>
                  {borrows.map((borrow) => (
                    <BorrowCard
                      key={borrow._id}
                      borrow={borrow}
                      onReturn={handleReturn}
                      isReturning={returningId === borrow._id}
                    />
                  ))}
                </TableBody>
              </Table>
            </div>
          </>
        )}
      </section>
    </main>
  );
};

export default MyBorrowsPage;

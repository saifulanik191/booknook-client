"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  BookOpen,
  ChevronDownIcon,
  Loader2Icon,
  MinusIcon,
  PlusIcon,
} from "lucide-react";

import MyBookCard from "@/app/Component/MyBookCard";
import BorrowCard from "@/app/Component/BorrowCard";
import PageLoader from "@/app/Component/PageLoader";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const API_URL = "http://localhost:8000";

const categories = ["Fiction", "Science", "History", "Productivity", "Others"];

const inputClass =
  "h-10 rounded-md border-[#D8D2C4] dark:border-[#34503F] bg-white dark:bg-[#1B2E24] px-3 text-sm text-[#2B2B26] dark:text-[#E9E4D8] placeholder:text-[#A39C8D] dark:placeholder:text-[#7F8C7A] focus-visible:border-[#22392C] dark:focus-visible:border-[#8FA36A] focus-visible:ring-[#22392C]/15 dark:focus-visible:ring-[#8FA36A]/20";

const readOnlyClass =
  "h-10 rounded-md border-[#E5DECD] dark:border-[#34503F] bg-[#F6F1E7] dark:bg-[#1F3529] px-3 text-sm text-[#6E7568] dark:text-[#C8B8A5] placeholder:text-[#8A8574] focus-visible:border-[#E5DECD] focus-visible:ring-0";

const stepButtonClass =
  "flex size-10 shrink-0 items-center justify-center rounded-md border border-[#D8D2C4] dark:border-[#34503F] bg-[#F7F3EA] dark:bg-[#172820] text-[#22392C] dark:text-[#E9E4D8] transition-colors hover:border-[#22392C] hover:bg-[#22392C] hover:text-[#F7F3EA] dark:hover:border-[#F4F1E7] dark:hover:bg-[#F4F1E7] dark:hover:text-[#172820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:focus-visible:ring-offset-[#20372B] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#D8D2C4] disabled:hover:bg-[#F7F3EA] disabled:hover:text-[#22392C] dark:disabled:hover:border-[#34503F] dark:disabled:hover:bg-[#172820] dark:disabled:hover:text-[#E9E4D8]";

const MyBooksPage = () => {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [result, setResult] = useState(null);
  const [reloadKey, setReloadKey] = useState(0);
  const [editingBook, setEditingBook] = useState(null);
  const [deletingBook, setDeletingBook] = useState(null);
  const [isDeleting, setIsDeleting] = useState(false);

  const [borrowsResult, setBorrowsResult] = useState(null);
  const [borrowsReloadKey, setBorrowsReloadKey] = useState(0);
  const [returningId, setReturningId] = useState(null);

  useEffect(() => {
    if (!user?.email) return;

    let ignore = false;

    fetch(`${API_URL}/my-books?email=${encodeURIComponent(user.email)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Could not load your books.");
        return res.json();
      })
      .then((books) => {
        if (ignore) return;
        setResult({
          email: user.email,
          books: Array.isArray(books) ? books : [],
          error: "",
        });
      })
      .catch((error) => {
        if (ignore) return;
        setResult({
          email: user.email,
          books: [],
          error: error.message || "Could not load your books.",
        });
      });

    return () => {
      ignore = true;
    };
  }, [user?.email, reloadKey]);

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
        setBorrowsResult({
          email: user.email,
          borrows: Array.isArray(borrows) ? borrows : [],
          error: "",
        });
      })
      .catch((error) => {
        if (ignore) return;
        setBorrowsResult({
          email: user.email,
          borrows: [],
          error: error.message || "Could not load your borrowed books.",
        });
      });

    return () => {
      ignore = true;
    };
  }, [user?.email, borrowsReloadKey]);

  const hasLoaded = Boolean(user?.email) && result?.email === user?.email;
  const books = hasLoaded ? result.books : [];
  const loadError = hasLoaded ? result.error : "";
  const isLoading = Boolean(user?.email) && !hasLoaded;

  const hasBorrowsLoaded =
    Boolean(user?.email) && borrowsResult?.email === user?.email;
  const borrows = hasBorrowsLoaded ? borrowsResult.borrows : [];
  const borrowsError = hasBorrowsLoaded ? borrowsResult.error : "";
  const isBorrowsLoading = Boolean(user?.email) && !hasBorrowsLoaded;

  const handleRetry = () => {
    setResult(null);
    setReloadKey((key) => key + 1);
  };

  const handleBorrowsRetry = () => {
    setBorrowsResult(null);
    setBorrowsReloadKey((key) => key + 1);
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

      setBorrowsResult((previous) => {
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

  const handleBookSaved = (updatedBook) => {
    setResult((previous) => {
      if (!previous || previous.email !== user?.email) return previous;

      return {
        ...previous,
        books: previous.books.map((book) =>
          book._id === updatedBook._id ? updatedBook : book,
        ),
      };
    });
    setEditingBook(null);
  };

  const handleDelete = async () => {
    if (!deletingBook || !user?.email) return;

    setIsDeleting(true);

    try {
      const res = await fetch(
        `${API_URL}/delete-book/${deletingBook._id}?email=${encodeURIComponent(user.email)}`,
        { method: "DELETE" },
      );
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Could not delete the book.");
      }

      setResult((previous) => {
        if (!previous || previous.email !== user.email) return previous;

        return {
          ...previous,
          books: previous.books.filter((book) => book._id !== deletingBook._id),
        };
      });

      toast.add({
        type: "success",
        title: "Book deleted",
        description: `"${deletingBook.title}" was removed from your shelf.`,
      });
      setDeletingBook(null);
    } catch (error) {
      toast.add({
        type: "error",
        title: "Something went wrong",
        description: error.message || "Could not delete the book.",
      });
    } finally {
      setIsDeleting(false);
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
                Your shelf
              </p>
            </div>

            <h1 className="mt-5 max-w-[620px] font-display text-[clamp(2.3rem,3.8vw,3.3rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#1E3A2C] dark:text-[#F5F1E8]">
              The books you&apos;ve{" "}
              <span className="italic text-[#C26246] dark:text-[#D98A64]">
                shared.
              </span>
            </h1>

            <p className="mt-4 max-w-[480px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              Edit the details, update your copies, or take a title off the
              shelf whenever you&apos;re ready.
            </p>
          </div>

          <Link
            href="/add-book"
            className="group inline-flex h-11 w-fit items-center gap-2 bg-[#22392C] px-5 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EA] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6] dark:focus-visible:ring-offset-[#172820]"
          >
            Add a book
            <PlusIcon
              className="size-4 transition-transform duration-300 group-hover:rotate-90"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Content */}
        {isPending ? (
          <PageLoader label="Opening your shelf" />
        ) : !user ? (
          <div className="mt-9 border border-dashed border-[#D8D2C4] bg-[#FFFDF6] px-6 py-16 text-center dark:border-[#34503F] dark:bg-[#20372B] lg:mt-11">
            <BookOpen
              className="mx-auto size-9 text-[#8FA36A] dark:text-[#A4C3AC]"
              strokeWidth={1.3}
              aria-hidden="true"
            />
            <h2 className="mt-4 font-display text-[24px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
              Sign in to see your shelf.
            </h2>
            <p className="mx-auto mt-2 max-w-[380px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              Your shared books live here once you&apos;re signed in.
            </p>
            <Link
              href="/login"
              className="mt-6 inline-flex h-11 items-center bg-[#22392C] px-6 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:focus-visible:ring-offset-[#20372B]"
            >
              Login
            </Link>
          </div>
        ) : isLoading ? (
          <PageLoader label="Gathering your books" />
        ) : loadError ? (
          <div className="mt-9 border border-[#E9C9C1] bg-[#FFFDF6] px-6 py-12 text-center dark:border-[#6B3A2E] dark:bg-[#20372B] lg:mt-11">
            <h2 className="font-display text-[22px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
              We couldn&apos;t open your shelf.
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
        ) : books.length === 0 ? (
          <div className="mt-9 border border-dashed border-[#D8D2C4] bg-[#FFFDF6] px-6 py-16 text-center dark:border-[#34503F] dark:bg-[#20372B] lg:mt-11">
            <BookOpen
              className="mx-auto size-9 text-[#8FA36A] dark:text-[#A4C3AC]"
              strokeWidth={1.3}
              aria-hidden="true"
            />
            <h2 className="mt-4 font-display text-[24px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
              Nothing on your shelf yet.
            </h2>
            <p className="mx-auto mt-2 max-w-[380px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              Share a book from your collection and it will show up right here.
            </p>
            <Link
              href="/add-book"
              className="mt-6 inline-flex h-11 items-center gap-2 bg-[#22392C] px-6 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:focus-visible:ring-offset-[#20372B]"
            >
              Add your first book
            </Link>
          </div>
        ) : (
          <>
            <p className="mt-8 flex items-center gap-2.5 text-[11px] tracking-[0.06em] text-[#5C675A] dark:text-[#A4C3AC]">
              <span className="size-1.5 shrink-0 rounded-full bg-[#8FA36A]" />
              {books.length} {books.length === 1 ? "book" : "books"} on your
              shelf
            </p>

            <div className="mt-4 overflow-hidden rounded-xl border border-[#E5DECD] bg-[#FFFDF6] dark:border-[#34503F] dark:bg-[#20372B]">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[680px] caption-bottom text-sm">
                  <thead>
                    <tr className="border-b border-[#E5DECD] dark:border-[#34503F]">
                      <th
                        scope="col"
                        className="px-4 py-3.5 text-left text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6"
                      >
                        Book
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3.5 text-left text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6"
                      >
                        Category
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3.5 text-left text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6"
                      >
                        Copies
                      </th>
                      <th
                        scope="col"
                        className="px-4 py-3.5 text-right text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6"
                      >
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    {books.map((book) => (
                      <MyBookCard
                        key={book._id}
                        book={book}
                        onEdit={setEditingBook}
                        onDelete={setDeletingBook}
                      />
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </section>

      {/* Borrowed books */}
      {!isPending && user && (
        <section className="page-shell pb-14 lg:pb-20">
          <div className="border-t border-[#E5DECD] pt-10 dark:border-[#34503F] lg:pt-12">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-px w-7 bg-[#C26246]" />
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C675A] dark:text-[#A4C3AC]">
                    In your hands
                  </p>
                </div>

                <h2 className="mt-4 font-display text-[clamp(1.9rem,2.8vw,2.4rem)] leading-[1.08] font-medium tracking-[-0.02em] text-[#1E3A2C] dark:text-[#F5F1E8]">
                  Borrowed books
                </h2>

                <p className="mt-3 max-w-[480px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
                  One book at a time — return it when you&apos;re ready for the
                  next.
                </p>
              </div>

              <Link
                href="/all-books"
                className="inline-flex h-10 w-fit items-center border border-[#D8D2C4] px-4 text-[12.5px] font-medium text-[#22392C] transition-colors hover:border-[#22392C] hover:bg-[#F6F1E7] dark:border-[#3A5747] dark:text-[#E9E4D8] dark:hover:border-[#F4F1E7] dark:hover:bg-[#2A4436]"
              >
                Browse the shelves
              </Link>
            </div>

            {isBorrowsLoading ? (
              <PageLoader label="Checking your borrowed books" />
            ) : borrowsError ? (
              <div className="mt-7 border border-[#E9C9C1] bg-[#FFFDF6] px-6 py-10 text-center dark:border-[#6B3A2E] dark:bg-[#20372B]">
                <h3 className="font-display text-[20px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
                  We couldn&apos;t check your borrowed books.
                </h3>
                <p className="mx-auto mt-2 max-w-[360px] text-[13.5px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
                  {borrowsError}
                </p>
                <button
                  type="button"
                  onClick={handleBorrowsRetry}
                  className="mt-5 inline-flex h-10 items-center border border-[#D8D2C4] px-5 text-[13px] font-medium text-[#22392C] transition-colors hover:border-[#22392C] hover:bg-[#F6F1E7] dark:border-[#3A5747] dark:text-[#E9E4D8] dark:hover:border-[#F4F1E7] dark:hover:bg-[#2A4436]"
                >
                  Try again
                </button>
              </div>
            ) : borrows.length === 0 ? (
              <div className="mt-7 border border-dashed border-[#D8D2C4] bg-[#FFFDF6] px-6 py-12 text-center dark:border-[#34503F] dark:bg-[#20372B]">
                <BookOpen
                  className="mx-auto size-8 text-[#8FA36A] dark:text-[#A4C3AC]"
                  strokeWidth={1.3}
                  aria-hidden="true"
                />
                <h3 className="mt-3 font-display text-[22px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
                  No borrowed books right now.
                </h3>
                <p className="mx-auto mt-2 max-w-[360px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
                  Find a title on the shelves and borrow it — it will show up
                  here.
                </p>
                <Link
                  href="/all-books"
                  className="mt-5 inline-flex h-10 items-center bg-[#22392C] px-5 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6]"
                >
                  Find your next read
                </Link>
              </div>
            ) : (
              <>
                <p className="mt-7 flex items-center gap-2.5 text-[11px] tracking-[0.06em] text-[#5C675A] dark:text-[#A4C3AC]">
                  <span className="size-1.5 shrink-0 rounded-full bg-[#8FA36A]" />
                  {borrows.length} {borrows.length === 1 ? "book" : "books"}{" "}
                  borrowed
                </p>

                <div className="mt-4 overflow-hidden rounded-xl border border-[#E5DECD] bg-[#FFFDF6] dark:border-[#34503F] dark:bg-[#20372B]">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[760px] caption-bottom text-sm">
                      <thead>
                        <tr className="border-b border-[#E5DECD] dark:border-[#34503F]">
                          <th
                            scope="col"
                            className="px-4 py-3.5 text-left text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6"
                          >
                            Image
                          </th>
                          <th
                            scope="col"
                            className="px-4 py-3.5 text-left text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6"
                          >
                            Title
                          </th>
                          <th
                            scope="col"
                            className="px-4 py-3.5 text-left text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6"
                          >
                            Borrow Date
                          </th>
                          <th
                            scope="col"
                            className="px-4 py-3.5 text-left text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6"
                          >
                            Return Date
                          </th>
                          <th
                            scope="col"
                            className="px-4 py-3.5 text-right text-[12px] font-medium tracking-[0.02em] text-[#6E7568] dark:text-[#C8B8A5] sm:px-6"
                          >
                            Action
                          </th>
                        </tr>
                      </thead>

                      <tbody>
                        {borrows.map((borrow) => (
                          <BorrowCard
                            key={borrow._id}
                            borrow={borrow}
                            onReturn={handleReturn}
                            isReturning={returningId === borrow._id}
                          />
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </>
            )}
          </div>
        </section>
      )}

      {/* Edit book dialog */}
      {editingBook && (
        <EditBookDialog
          key={editingBook._id}
          book={editingBook}
          owner={{ email: user?.email, name: user?.name }}
          onClose={() => setEditingBook(null)}
          onSaved={handleBookSaved}
        />
      )}

      {/* Delete confirmation */}
      <AlertDialog
        open={Boolean(deletingBook)}
        onOpenChange={(open) => {
          if (!open && !isDeleting) setDeletingBook(null);
        }}
      >
        <AlertDialogContent className="border border-[#E5DECD] bg-[#FFFDF6] p-5 text-[#22392C] ring-0 shadow-[0_24px_80px_rgba(34,57,44,0.18)] dark:border-[#34503F] dark:bg-[#20372B] dark:text-[#E9E4D8] sm:max-w-md sm:p-6">
          <AlertDialogHeader>
            <AlertDialogTitle className="font-display text-[24px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
              Remove this book?
            </AlertDialogTitle>
            <AlertDialogDescription className="text-[13px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              &quot;{deletingBook?.title}&quot; will be removed from your shelf
              and from the public collection. This can&apos;t be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>

          <div className="mt-1 flex flex-col-reverse gap-2 border-t border-[#E5DECD] pt-4 dark:border-[#34503F] sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={() => setDeletingBook(null)}
              disabled={isDeleting}
              className="inline-flex h-10 items-center justify-center rounded-md border border-[#D8D2C4] px-4 text-[13px] font-medium text-[#22392C] transition-colors hover:border-[#22392C] hover:bg-[#F6F1E7] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#3A5747] dark:text-[#E9E4D8] dark:hover:border-[#F4F1E7] dark:hover:bg-[#2A4436]"
            >
              Keep it
            </button>
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#B3402C] px-4 text-[13px] font-medium text-white transition-colors hover:bg-[#9C3524] disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isDeleting && <Loader2Icon className="size-4 animate-spin" />}
              {isDeleting ? "Deleting..." : "Delete book"}
            </button>
          </div>
        </AlertDialogContent>
      </AlertDialog>
    </main>
  );
};

function EditBookDialog({ book, owner, onClose, onSaved }) {
  const [copies, setCopies] = useState(String(book.totalCopies ?? 1));
  const [isSaving, setIsSaving] = useState(false);

  const ownerEmail = book.userEmail || owner?.email || "";
  const ownerName = book.userName || owner?.name || "";

  const stepCopies = (delta) => {
    const current = Number(copies) || 1;
    setCopies(String(Math.min(99, Math.max(1, current + delta))));
  };

  const handleCopiesChange = (event) => {
    setCopies(event.target.value.replace(/\D/g, "").slice(0, 2));
  };

  const handleCopiesBlur = () => {
    const value = Number(copies);

    if (!copies || Number.isNaN(value) || value < 1) {
      setCopies("1");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    const payload = {
      ...data,
      totalCopies: Math.min(99, Math.max(1, Number(data.totalCopies) || 1)),
      userEmail: ownerEmail,
      userName: data.userName || ownerName,
    };

    setIsSaving(true);

    try {
      const res = await fetch(`${API_URL}/update-book/${book._id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });
      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(result.message || "Could not update the book.");
      }

      onSaved({ ...book, ...payload });

      toast.add({
        type: "success",
        title: "Book updated",
        description: `"${payload.title}" was updated successfully.`,
      });
    } catch (error) {
      toast.add({
        type: "error",
        title: "Something went wrong",
        description: error.message || "Could not update the book.",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog
      open
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DialogContent className="max-h-[90vh] overflow-y-auto border border-[#E5DECD] bg-[#FFFDF6] p-5 text-[#22392C] ring-0 shadow-[0_24px_80px_rgba(34,57,44,0.18)] dark:border-[#34503F] dark:bg-[#20372B] dark:text-[#E9E4D8] sm:max-w-2xl sm:p-7">
        <DialogHeader>
          <p className="text-[10px] uppercase tracking-[0.2em] text-[#A69D88] dark:text-[#8C8578]">
            Edit book
          </p>
          <DialogTitle className="font-display text-[24px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
            Update the details
          </DialogTitle>
          <DialogDescription className="text-[13px] leading-[1.7] text-[#6E7568] dark:text-[#C8B8A5]">
            Change anything that needs a fresh page — then save it back to your
            shelf.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="mt-1 space-y-5">
          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="edit-title">Book Title</FieldLabel>
              <Input
                id="edit-title"
                name="title"
                defaultValue={book.title ?? ""}
                placeholder="The Night Circus"
                className={inputClass}
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-author">Author Name</FieldLabel>
              <Input
                id="edit-author"
                name="author"
                defaultValue={book.author ?? ""}
                placeholder="Erin Morgenstern"
                className={inputClass}
                required
              />
            </Field>
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="edit-category">Category</FieldLabel>
              <div className="relative">
                <select
                  id="edit-category"
                  name="category"
                  defaultValue={book.category || "Others"}
                  className="h-10 w-full appearance-none rounded-md border border-[#D8D2C4] bg-white px-3 pr-9 text-sm text-[#2B2B26] outline-none focus-visible:border-[#22392C] focus-visible:ring-3 focus-visible:ring-[#22392C]/15 dark:border-[#34503F] dark:bg-[#1B2E24] dark:text-[#E9E4D8] dark:focus-visible:border-[#8FA36A] dark:focus-visible:ring-[#8FA36A]/20"
                >
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <ChevronDownIcon
                  className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#6E7568] dark:text-[#C8B8A5]"
                  aria-hidden="true"
                />
              </div>
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-totalCopies">Total Copies</FieldLabel>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => stepCopies(-1)}
                  disabled={Number(copies) <= 1}
                  aria-label="Decrease total copies"
                  className={stepButtonClass}
                >
                  <MinusIcon className="size-4" strokeWidth={1.8} />
                </button>

                <Input
                  id="edit-totalCopies"
                  name="totalCopies"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  max={99}
                  value={copies}
                  onChange={handleCopiesChange}
                  onBlur={handleCopiesBlur}
                  className={cn(
                    inputClass,
                    "flex-1 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                  )}
                  required
                />

                <button
                  type="button"
                  onClick={() => stepCopies(1)}
                  disabled={Number(copies) >= 99}
                  aria-label="Increase total copies"
                  className={stepButtonClass}
                >
                  <PlusIcon className="size-4" strokeWidth={1.8} />
                </button>
              </div>
              <p className="text-xs text-[#8A8574] dark:text-[#A9A294]">
                How many copies can you share?
              </p>
            </Field>
          </div>

          <Field>
            <FieldLabel htmlFor="edit-image">Book Image URL</FieldLabel>
            <Input
              id="edit-image"
              name="image"
              type="url"
              defaultValue={book.image ?? ""}
              placeholder="https://example.com/book-cover.jpg"
              className={inputClass}
              required
            />
            <p className="text-xs text-[#8A8574] dark:text-[#A9A294]">
              Paste a direct image link from ImgBB, Postimage, or anywhere else.
            </p>
          </Field>

          <Field>
            <FieldLabel htmlFor="edit-description">
              Short Description
            </FieldLabel>
            <Textarea
              id="edit-description"
              name="description"
              defaultValue={book.description ?? ""}
              placeholder="What is this book about?"
              className="min-h-[96px] rounded-md border-[#D8D2C4] bg-white px-3 py-2 text-sm text-[#2B2B26] placeholder:text-[#A39C8D] focus-visible:border-[#22392C] focus-visible:ring-[#22392C]/15 dark:border-[#34503F] dark:bg-[#1B2E24] dark:text-[#E9E4D8] dark:placeholder:text-[#7F8C7A] dark:focus-visible:border-[#8FA36A] dark:focus-visible:ring-[#8FA36A]/20"
              required
            />
          </Field>

          <div className="grid gap-5 sm:grid-cols-2">
            <Field>
              <FieldLabel htmlFor="edit-userName">User Name</FieldLabel>
              <Input
                id="edit-userName"
                name="userName"
                defaultValue={ownerName}
                placeholder="Your name"
                className={readOnlyClass}
                readOnly
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="edit-userEmail">User Email</FieldLabel>
              <Input
                id="edit-userEmail"
                name="userEmail"
                type="email"
                defaultValue={ownerEmail}
                placeholder="Your email"
                className={readOnlyClass}
                readOnly
              />
            </Field>
          </div>

          <div className="flex flex-col-reverse gap-2 border-t border-[#E5DECD] pt-5 dark:border-[#34503F] sm:flex-row sm:justify-end">
            <button
              type="button"
              onClick={onClose}
              disabled={isSaving}
              className="inline-flex h-10 items-center justify-center rounded-md border border-[#D8D2C4] px-4 text-[13px] font-medium text-[#22392C] transition-colors hover:border-[#22392C] hover:bg-[#F6F1E7] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#3A5747] dark:text-[#E9E4D8] dark:hover:border-[#F4F1E7] dark:hover:bg-[#2A4436]"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#22392C] px-5 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] disabled:cursor-not-allowed disabled:opacity-70 dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6]"
            >
              {isSaving && <Loader2Icon className="size-4 animate-spin" />}
              {isSaving ? "Saving..." : "Save changes"}
            </button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default MyBooksPage;

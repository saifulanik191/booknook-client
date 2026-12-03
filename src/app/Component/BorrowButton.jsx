"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Loader2Icon } from "lucide-react";

import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

const API_URL = "http://localhost:8000";

const BorrowButton = ({ book }) => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [status, setStatus] = useState(null);
  const [isBorrowing, setIsBorrowing] = useState(false);

  useEffect(() => {
    if (!user?.email) return;

    let ignore = false;

    fetch(`${API_URL}/my-borrows?email=${encodeURIComponent(user.email)}`)
      .then((res) => {
        if (!res.ok) throw new Error("Could not check your borrowed books.");
        return res.json();
      })
      .then((borrows) => {
        if (ignore) return;
        setStatus({
          email: user.email,
          borrows: Array.isArray(borrows) ? borrows : [],
          error: "",
        });
      })
      .catch((error) => {
        if (ignore) return;
        setStatus({
          email: user.email,
          borrows: [],
          error: error.message || "Could not check your borrowed books.",
        });
      });

    return () => {
      ignore = true;
    };
  }, [user?.email]);

  const hasStatus = Boolean(user?.email) && status?.email === user?.email;
  const activeBorrow = hasStatus && !status.error ? status.borrows[0] : null;
  const isSameBook = activeBorrow?.bookId === book._id;
  const isOwnBook =
    Boolean(user?.email) &&
    book.userEmail?.toLowerCase() === user.email.toLowerCase();
  const copiesLeft = Number(book.availableCopies ?? book.totalCopies ?? 0);
  const noCopies = copiesLeft <= 0;
  const isChecking = Boolean(user?.email) && !hasStatus;

  const isDisabled =
    isPending ||
    isChecking ||
    isBorrowing ||
    noCopies ||
    isOwnBook ||
    Boolean(activeBorrow);

  let label = "Borrow This Book";

  if (isPending || isChecking) {
    label = "Checking availability...";
  } else if (!user) {
    label = "Sign in to borrow";
  } else if (isOwnBook) {
    label = "Your own book";
  } else if (noCopies) {
    label = "No copies left";
  } else if (activeBorrow) {
    label = isSameBook ? "Borrowed" : "One book at a time";
  } else if (isBorrowing) {
    label = "Borrowing...";
  }

  const handleBorrow = async () => {
    if (!user?.email) {
      toast.add({
        type: "error",
        title: "Please sign in",
        description: "You need an account to borrow a book.",
      });
      return;
    }

    setIsBorrowing(true);

    try {
      const res = await fetch(`${API_URL}/borrow-book`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookId: book._id,
          borrowerEmail: user.email,
          borrowerName: user.name,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Could not borrow this book.");
      }

      setStatus({ email: user.email, borrows: [data], error: "" });
      toast.add({
        type: "success",
        title: "Book borrowed",
        description: `"${book.title}" is yours for the next seven days.`,
      });
      router.refresh();
    } catch (error) {
      toast.add({
        type: "error",
        title: "Something went wrong",
        description: error.message || "Could not borrow this book.",
      });
    } finally {
      setIsBorrowing(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleBorrow}
      disabled={isDisabled}
      className="inline-flex h-12 items-center justify-center gap-2 rounded-md bg-[#204d36] px-6 text-sm text-white transition-colors hover:bg-[#183c29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#204d36]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#f8f6ef] disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-[#172820]"
    >
      {isBorrowing ? (
        <Loader2Icon className="size-4 animate-spin" />
      ) : (
        <ArrowUpRight className="size-4" />
      )}
      {label}
    </button>
  );
};

export default BorrowButton;

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowUpRight, Loader2Icon } from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";

const API_URL = "http://localhost:8000";

const readOnlyClass =
  "h-10 rounded-md border-[#E5DECD] dark:border-[#34503F] bg-[#F6F1E7] dark:bg-[#1F3529] px-3 text-sm text-[#6E7568] dark:text-[#C8B8A5] placeholder:text-[#8A8574] focus-visible:border-[#E5DECD] focus-visible:ring-0";

const BorrowButton = ({ book }) => {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [open, setOpen] = useState(false);
  const [isBorrowing, setIsBorrowing] = useState(false);

  const copiesLeft = Number(book.availableCopies ?? book.totalCopies ?? 0);
  const isOwnBook =
    Boolean(user?.email) &&
    book.userEmail?.toLowerCase() === user.email.toLowerCase();
  const noCopies = copiesLeft <= 0;

  const isDisabled = isPending || isBorrowing || noCopies || isOwnBook;

  let label = "Borrow This Book";

  if (isPending) {
    label = "Checking availability...";
  } else if (isOwnBook) {
    label = "Your own book";
  } else if (noCopies) {
    label = "No copies left";
  } else if (!user) {
    label = "Sign in to borrow";
  }

  const handleOpen = () => {
    if (!user?.email) {
      toast.add({
        type: "error",
        title: "Please sign in",
        description: "You need an account to borrow a book.",
      });
      return;
    }

    setOpen(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!user?.email) return;

    setIsBorrowing(true);

    try {
      const res = await fetch(`${API_URL}/borrow-book`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          bookId: book._id,
          userEmail: user.email,
        }),
      });
      const data = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(data.message || "Could not borrow this book.");
      }

      setOpen(false);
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
    <>
      <button
        type="button"
        onClick={handleOpen}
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

      <Dialog
        open={open}
        onOpenChange={(nextOpen) => {
          if (!isBorrowing) setOpen(nextOpen);
        }}
      >
        <DialogContent className="border border-[#E5DECD] bg-[#FFFDF6] p-5 text-[#22392C] ring-0 shadow-[0_24px_80px_rgba(34,57,44,0.18)] dark:border-[#34503F] dark:bg-[#20372B] dark:text-[#E9E4D8] sm:max-w-md sm:p-6">
          <DialogHeader>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#A69D88] dark:text-[#8C8578]">
              Borrow this book
            </p>
            <DialogTitle className="font-display text-[24px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
              {book.title}
            </DialogTitle>
            <DialogDescription className="text-[13px] leading-[1.7] text-[#6E7568] dark:text-[#C8B8A5]">
              Confirm your details below. The book is due back seven days after
              you borrow it.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleSubmit} className="mt-1 space-y-5">
            <Field>
              <FieldLabel htmlFor="borrow-name">User Name</FieldLabel>
              <Input
                id="borrow-name"
                value={user?.name ?? ""}
                placeholder="Your name"
                className={readOnlyClass}
                readOnly
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="borrow-email">User Email</FieldLabel>
              <Input
                id="borrow-email"
                type="email"
                value={user?.email ?? ""}
                placeholder="Your email"
                className={readOnlyClass}
                readOnly
              />
            </Field>

            <div className="rounded-md border border-[#E5DECD] bg-[#F6F1E7] px-4 py-3 text-[12.5px] leading-[1.7] text-[#6E7568] dark:border-[#34503F] dark:bg-[#1F3529] dark:text-[#C8B8A5]">
              Borrowing <span className="font-medium text-[#22392C] dark:text-[#E9E4D8]">{book.title}</span>
              {book.author ? ` by ${book.author}` : ""} for 7 days.
            </div>

            <div className="flex flex-col-reverse gap-2 border-t border-[#E5DECD] pt-4 dark:border-[#34503F] sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => setOpen(false)}
                disabled={isBorrowing}
                className="inline-flex h-10 items-center justify-center rounded-md border border-[#D8D2C4] px-4 text-[13px] font-medium text-[#22392C] transition-colors hover:border-[#22392C] hover:bg-[#F6F1E7] disabled:cursor-not-allowed disabled:opacity-50 dark:border-[#3A5747] dark:text-[#E9E4D8] dark:hover:border-[#F4F1E7] dark:hover:bg-[#2A4436]"
              >
                Cancel
              </button>
              <button
                type="submit"
                disabled={isBorrowing}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#22392C] px-5 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] disabled:cursor-not-allowed disabled:opacity-70 dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6]"
              >
                {isBorrowing && <Loader2Icon className="size-4 animate-spin" />}
                {isBorrowing ? "Borrowing..." : "Confirm Borrow"}
              </button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default BorrowButton;

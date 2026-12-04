"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen, Loader2Icon } from "lucide-react";

import { TableCell, TableRow } from "@/components/ui/table";

const dateFormatter = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
});

const formatDate = (value) => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return "—";

  return dateFormatter.format(date);
};

const BorrowCard = ({ borrow, onReturn, isReturning = false }) => {
  const { title, image, borrowDate, returnDate } = borrow;
  const [coverFailed, setCoverFailed] = useState(false);

  const showCover = Boolean(image) && !coverFailed;

  return (
    <TableRow className="border-[#E5DECD] hover:bg-[#F6F1E7]/60 dark:border-[#34503F] dark:hover:bg-[#2A4436]/40">
      {/* Image */}
      <TableCell className="px-4 py-4 sm:px-6">
        <div className="relative h-16 w-11 shrink-0 overflow-hidden rounded-md bg-[#EFE9DC] dark:bg-[#223A2D]">
          {showCover ? (
            <Image
              src={image}
              alt={`Cover of ${title}`}
              fill
              sizes="44px"
              onError={() => setCoverFailed(true)}
              className="object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center text-[#A69D88] dark:text-[#8C8578]">
              <BookOpen
                className="size-5"
                strokeWidth={1.3}
                aria-hidden="true"
              />
            </div>
          )}
        </div>
      </TableCell>

      {/* Title */}
      <TableCell className="px-4 py-4 sm:px-6">
        <p className="max-w-[220px] truncate text-[14px] font-medium text-[#1E3A2C] dark:text-[#F5F1E8] sm:max-w-[320px]">
          {title}
        </p>
      </TableCell>

      {/* Borrow date */}
      <TableCell
        suppressHydrationWarning
        className="px-4 py-4 text-[13px] text-[#3E4A3C] dark:text-[#C8B8A5] sm:px-6"
      >
        {formatDate(borrowDate)}
      </TableCell>

      {/* Return date */}
      <TableCell
        suppressHydrationWarning
        className="px-4 py-4 text-[13px] text-[#3E4A3C] dark:text-[#C8B8A5] sm:px-6"
      >
        {formatDate(returnDate)}
      </TableCell>

      {/* Action */}
      <TableCell className="px-4 py-4 sm:px-6">
        <div className="flex items-center justify-end">
          <button
            type="button"
            onClick={() => onReturn(borrow)}
            disabled={isReturning}
            className="inline-flex h-9 items-center justify-center gap-2 rounded-md border border-[#D8D2C4] bg-transparent px-3.5 text-[12px] font-medium text-[#22392C] transition-colors hover:border-[#22392C] hover:bg-[#F6F1E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] disabled:cursor-not-allowed disabled:opacity-60 dark:border-[#3A5747] dark:text-[#E9E4D8] dark:hover:border-[#F4F1E7] dark:hover:bg-[#2A4436] dark:focus-visible:ring-offset-[#20372B]"
          >
            {isReturning && <Loader2Icon className="size-3.5 animate-spin" />}
            {isReturning ? "Returning..." : "Return Book"}
          </button>
        </div>
      </TableCell>
    </TableRow>
  );
};

export default BorrowCard;

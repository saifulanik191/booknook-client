"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";

const editButtonClass =
  "inline-flex h-9 items-center justify-center rounded-md border border-[#D8D2C4] bg-transparent px-3.5 text-[12px] font-medium text-[#22392C] transition-colors hover:border-[#22392C] hover:bg-[#F6F1E7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:border-[#3A5747] dark:text-[#E9E4D8] dark:hover:border-[#F4F1E7] dark:hover:bg-[#2A4436] dark:focus-visible:ring-offset-[#20372B]";

const deleteButtonClass =
  "inline-flex h-9 items-center justify-center rounded-md border border-[#F3D3CB] bg-[#FBEAE5] px-3.5 text-[12px] font-medium text-[#B3402C] transition-colors hover:border-[#E9B9AD] hover:bg-[#F7DAD3] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B3402C]/25 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:border-[#6B3A2E] dark:bg-[#3A241E] dark:text-[#F0A18C] dark:hover:border-[#875043] dark:hover:bg-[#4A2C24] dark:focus-visible:ring-offset-[#20372B]";

const MyBookCard = ({ book, onEdit, onDelete }) => {
  const { title, author, category, totalCopies, image } = book;
  const [coverFailed, setCoverFailed] = useState(false);

  const showCover = Boolean(image) && !coverFailed;

  return (
    <tr className="border-b border-[#E5DECD] transition-colors last:border-b-0 hover:bg-[#F6F1E7]/60 dark:border-[#34503F] dark:hover:bg-[#2A4436]/40">
      {/* Book */}
      <td className="px-4 py-4 sm:px-6">
        <div className="flex items-center gap-3">
          <div className="relative h-14 w-10 shrink-0 overflow-hidden rounded-md bg-[#EFE9DC] dark:bg-[#223A2D]">
            {showCover ? (
              <Image
                src={image}
                alt={`Cover of ${title}`}
                fill
                sizes="40px"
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

          <div className="min-w-0 max-w-[220px] sm:max-w-[320px]">
            <p className="truncate text-[14px] font-medium text-[#1E3A2C] dark:text-[#F5F1E8]">
              {title}
            </p>
            <p className="mt-0.5 truncate text-[12.5px] text-[#8A8574] dark:text-[#A9A294]">
              {author || "Unknown author"}
            </p>
          </div>
        </div>
      </td>

      {/* Category */}
      <td className="px-4 py-4">
        <span className="inline-flex items-center rounded-full bg-[#EFE8D8] px-3 py-1 text-[11px] tracking-[0.06em] text-[#5C675A] dark:bg-[#2A4436] dark:text-[#A4C3AC]">
          {category || "Others"}
        </span>
      </td>

      {/* Copies */}
      <td className="px-4 py-4 text-[13px] text-[#3E4A3C] dark:text-[#C8B8A5]">
        {totalCopies ?? 1}
      </td>

      {/* Actions */}
      <td className="px-4 py-4 sm:px-6">
        <div className="flex items-center justify-end gap-2">
          <button
            type="button"
            onClick={() => onEdit(book)}
            className={editButtonClass}
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => onDelete(book)}
            className={deleteButtonClass}
          >
            Delete
          </button>
        </div>
      </td>
    </tr>
  );
};

export default MyBookCard;

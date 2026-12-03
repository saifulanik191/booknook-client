"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

const BookCard = ({ book, eager = false }) => {
  const { _id, title, author, category, image } = book;
  const [coverFailed, setCoverFailed] = useState(false);

  const showCover = Boolean(image) && !coverFailed;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E5DECD] dark:border-[#34503F] bg-[#FFFDF6] dark:bg-[#20372B] shadow-[0_1px_2px_rgba(34,57,44,0.05)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D5CBB6] hover:shadow-[0_16px_36px_rgba(34,57,44,0.10)] dark:hover:border-[#3F5C4A]">
      {/* Cover */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFE9DC] dark:bg-[#223A2D]">
        {showCover ? (
          <Image
            src={image}
            alt={`Cover of ${title}`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            loading={eager ? "eager" : "lazy"}
            onError={() => setCoverFailed(true)}
            className="object-cover transition-transform duration-[700ms] ease-out group-hover:scale-[1.04]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-[#A69D88] dark:text-[#8C8578]">
            <BookOpen className="size-10" strokeWidth={1.2} aria-hidden="true" />
          </div>
        )}
      </div>

      {/* Details */}
      <div className="flex flex-1 flex-col p-5">
        <span className="inline-flex w-fit items-center rounded-full bg-[#EFE8D8] dark:bg-[#2A4436] px-3 py-1 text-[11px] tracking-[0.06em] text-[#5C675A] dark:text-[#A4C3AC]">
          {category || "Others"}
        </span>

        <h3 className="mt-3 line-clamp-2 font-display text-[20px] leading-[1.25] font-medium text-[#1E3A2C] dark:text-[#F5F1E8]">
          {title}
        </h3>

        <p className="mt-2 text-[13px] text-[#8A8574] dark:text-[#A9A294]">
          by <span className="text-[#5C675A] dark:text-[#A4C3AC]">{author || "Unknown author"}</span>
        </p>

        <div className="mt-auto pt-5">
          <Link
            href={`/all-books/${_id}`}
            className="group/button flex h-10 w-full items-center justify-center gap-2 rounded-md bg-[#1F4D36] text-[13px] font-medium text-white transition-colors hover:bg-[#2A5C43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1F4D36]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6] dark:focus-visible:ring-[#F4F1E7]/40 dark:focus-visible:ring-offset-[#20372B]"
          >
            View Details
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover/button:translate-x-1"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
};

export default BookCard;

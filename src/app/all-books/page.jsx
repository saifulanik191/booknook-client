import { Suspense } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import BookCard from "@/app/Component/BookCard";
import PageLoader from "@/app/Component/PageLoader";

const AllBookPage = () => {
  return (
    <main className="flex-1 bg-[#F7F3EA] dark:bg-[#172820] text-[#22392C] dark:text-[#E9E4D8]">
      <Suspense
        fallback={
          <section className="page-shell py-12 sm:py-14 lg:py-16">
            <PageLoader label="Loading the shelves" />
          </section>
        }
      >
        <BooksSection />
      </Suspense>
    </main>
  );
};

async function BooksSection() {
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/allbooks`);

  if (!res.ok) {
    throw new Error("Failed to load books");
  }

  const books = await res.json();

  return (
    <section className="page-shell py-12 sm:py-14 lg:py-16">
      {/* Page header */}
      <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="h-px w-7 bg-[#C26246]" />
            <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C675A] dark:text-[#A4C3AC]">
              Browse the shelves
            </p>
          </div>

          <h1 className="mt-5 max-w-[640px] font-display text-[clamp(2.3rem,3.8vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#1E3A2C] dark:text-[#F5F1E8]">
            Every shelf holds a story worth{" "}
            <span className="italic text-[#C26246] dark:text-[#D98A64]">
              opening.
            </span>
          </h1>

          <p className="mt-4 max-w-[480px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
            Borrow what catches your eye, and bring it back once the last page
            turns.
          </p>
        </div>

        <p className="flex items-center gap-2.5 text-[11px] tracking-[0.06em] text-[#5C675A] dark:text-[#A4C3AC] lg:pb-1">
          <span className="size-1.5 shrink-0 rounded-full bg-[#8FA36A]" />
          {books.length} {books.length === 1 ? "book" : "books"} on the shelf
        </p>
      </div>

      {/* Books */}
      {books.length > 0 ? (
        <div className="mt-9 grid gap-5 sm:grid-cols-2 sm:gap-6 lg:mt-11 lg:grid-cols-3">
          {books.map((book, index) => (
            <BookCard key={book._id} book={book} eager={index < 3} />
          ))}
        </div>
      ) : (
        <div className="mt-9 border border-dashed border-[#D8D2C4] dark:border-[#34503F] bg-[#FFFDF6] dark:bg-[#20372B] px-6 py-16 text-center lg:mt-11">
          <BookOpen
            className="mx-auto size-9 text-[#8FA36A] dark:text-[#A4C3AC]"
            strokeWidth={1.3}
            aria-hidden="true"
          />
          <h2 className="mt-4 font-display text-[24px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
            The shelves are still filling up.
          </h2>
          <p className="mx-auto mt-2 max-w-[360px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
            Be the first to share a book from your own collection with the
            neighborhood.
          </p>
          <Link
            href="/add-book"
            className="group mt-6 inline-flex h-11 items-center gap-2 bg-[#22392C] px-6 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:focus-visible:ring-offset-[#20372B]"
          >
            Add a book
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </Link>
        </div>
      )}
    </section>
  );
}

export default AllBookPage;

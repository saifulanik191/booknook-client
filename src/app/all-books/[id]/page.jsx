import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, UserRound, Mail, Library } from "lucide-react";
import Image from "next/image";

import BorrowButton from "@/app/Component/BorrowButton";
import PageLoader from "@/app/Component/PageLoader";

const BookDetailsPage = ({ params }) => {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#f8f6ef] py-12 dark:bg-[#172820] md:py-20">
          <div className="container mx-auto px-5 lg:px-10">
            <PageLoader label="Loading book details" />
          </div>
        </main>
      }
    >
      <BookDetails params={params} />
    </Suspense>
  );
};

async function BookDetails({ params }) {
  // Await params inside the Suspense boundary so the page shell can prerender
  const { id } = await params;

  // Fetch single book from backend
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/allbooks/${id}`);

  // Handle book not found
  if (res.status === 404) {
    notFound();
  }

  if (!res.ok) {
    throw new Error("Failed to fetch book details");
  }

  const book = await res.json();

  // Copies available for borrowing
  const copiesLeft = book.availableCopies ?? book.totalCopies ?? 0;

  // Reader who shared this book
  const addedByName = book.userName?.trim() || "Library Member";
  const addedByEmail = book.userEmail?.trim() || null;
  const addedByInitial = addedByName.charAt(0).toUpperCase();

  return (
    <main className="min-h-screen bg-[#f8f6ef] py-12 dark:bg-[#172820] md:py-20">
      <div className="container mx-auto px-5 lg:px-10">
        {/* Main Book Details */}
        <div className="grid items-start gap-10 md:grid-cols-2 md:gap-12 lg:gap-16">
          {/* Book Cover */}
          <div className="relative mx-auto w-full max-w-[480px]">
            <div className="overflow-hidden rounded-xl border border-[#e5dccd] bg-[#eee9df] shadow-[0_15px_40px_rgba(32,60,50,0.10)]">
              <Image
                width={400}
                height={600}
                src={book.image}
                alt={book.title}
                className="h-[480px] w-full object-contain sm:h-[600px] md:h-[650px] lg:h-[700px]"
              />
            </div>

            {/* Image Caption */}
            <div className="mt-4 flex items-center justify-between">
              <p className="text-xs tracking-wide text-[#8a8276] dark:text-gray-400">
                BOOK NOOK COLLECTION
              </p>

              <span className="flex items-center gap-2 text-xs text-[#557361] dark:text-[#a4c3ac]">
                <BookOpen size={14} />
                Book Details
              </span>
            </div>
          </div>

          {/* Book Information */}
          <div className="flex flex-col pt-2 md:pt-4">
            {/* Category */}
            <div className="mb-5">
              <span className="inline-flex rounded-full bg-[#eee5d6] px-4 py-1.5 text-xs font-medium text-[#715d43] dark:bg-[#30483a] dark:text-[#e7d8bf]">
                {book.category}
              </span>
            </div>

            {/* Book Title */}
            <h1 className="font-serif text-4xl font-semibold leading-tight tracking-tight text-[#203c32] dark:text-[#f5f1e8] sm:text-5xl lg:text-6xl">
              {book.title}
            </h1>

            {/* Author */}
            <p className="mt-4 text-lg text-[#8b715f] dark:text-[#c8b8a5]">
              by {book.author}
            </p>

            {/* Description */}
            <div className="mt-7">
              <p className="text-sm leading-8 text-[#555f57] dark:text-gray-300 sm:text-base">
                {book.description}
              </p>
            </div>

            {/* Divider */}
            <div className="my-8 border-t border-[#e4dbcc] dark:border-gray-700" />

            {/* Book Information Card */}
            <div className="grid grid-cols-2 gap-5 rounded-xl border border-[#e4d9c8] bg-[#fdfbf6] p-5 dark:border-gray-700 dark:bg-[#20372b] sm:p-6">
              {/* Added By */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#9a8b78] dark:text-gray-400">
                  <UserRound size={15} />
                  Added By
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#eee5d6] text-sm font-semibold text-[#715d43] dark:bg-[#30483a] dark:text-[#e7d8bf]">
                    {addedByInitial}
                  </div>

                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-[#203c32] dark:text-white">
                      {addedByName}
                    </p>

                    {addedByEmail && (
                      <p className="mt-1 flex items-center gap-1.5 truncate text-xs text-[#8b715f] dark:text-gray-300">
                        <Mail size={13} className="shrink-0" />
                        {addedByEmail}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Copies Left */}
              <div className="space-y-4">
                <div className="flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-[#9a8b78] dark:text-gray-400">
                  <Library size={15} />
                  Copies Left
                </div>

                <div>
                  <p className="text-3xl font-serif font-semibold text-[#203c32] dark:text-white">
                    {copiesLeft}
                  </p>

                  <p className="mt-1 text-xs text-[#8b715f] dark:text-gray-400">
                    {copiesLeft > 0
                      ? "Available for borrowing"
                      : "Currently unavailable"}
                  </p>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <BorrowButton book={book} />

              <Link
                href="/all-books"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#203c32] transition hover:text-[#c97852] dark:text-gray-200"
              >
                <ArrowLeft size={16} />
                Back to all books
              </Link>
            </div>

            {/* Bottom Note */}
            <div className="mt-12 border-t border-[#e4dbcc] pt-6 dark:border-gray-700">
              <p className="font-serif text-lg italic text-[#8b715f] dark:text-[#c8b8a5]">
                Every book you share leaves a little light on.
              </p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}

export default BookDetailsPage;

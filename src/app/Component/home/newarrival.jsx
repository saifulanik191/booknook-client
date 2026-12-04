import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, BookOpen } from "lucide-react";

const NewArrivals = async () => {
  // Step 1: Fetch latest 6 books from backend
  const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/latest-books`, {
    cache: "no-store",
  });

  // Step 2: Convert response into JSON
  if (!res.ok) {
    throw new Error("Failed to fetch latest books");
  }

  const books = await res.json();

  return (
    <section
      id="new-arrivals"
      className="scroll-mt-20 border-t border-[#E7E1D2] dark:border-[#2C4636] bg-[#F7F3EA] dark:bg-[#172820] text-[#22392C] dark:text-[#E9E4D8]"
    >
      <div className="page-shell py-14 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#C26246]" />
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C675A] dark:text-[#A4C3AC]">
                Fresh from the shelf
              </p>
            </div>

            <h2 className="mt-5 max-w-[640px] font-display text-[clamp(2.3rem,3.8vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#1E3A2C] dark:text-[#F5F1E8]">
              New to the{" "}
              <span className="italic text-[#C26246] dark:text-[#D98A64]">
                nook.
              </span>
            </h2>

            <p className="mt-4 text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              Recently added, ready to be loved by someone new.
            </p>
          </div>

          <p className="flex items-center gap-2.5 text-[11px] tracking-[0.06em] text-[#5C675A] dark:text-[#A4C3AC] lg:pb-1">
            <span className="size-1.5 shrink-0 rounded-full bg-[#8FA36A]" />
            {books.length} fresh {books.length === 1 ? "story" : "stories"} on
            the shelf
          </p>
        </div>

        {/* Books */}
        {books.length > 0 ? (
          <ul className="mt-9 grid grid-cols-2 gap-x-4 gap-y-9 sm:mt-10 sm:grid-cols-3 sm:gap-x-5 lg:mt-11 lg:grid-cols-[repeat(auto-fit,minmax(140px,1fr))]">
            {books.map((book) => (
              <li key={book._id} className="group">
                <Link
                  href={`/all-books/${book._id}`}
                  className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/50 dark:focus-visible:ring-[#A4C3AC]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EA] dark:focus-visible:ring-offset-[#172820]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#E7E1D2] dark:bg-[#223A2D]">
                    <Image
                      src={book.image}
                      alt={`Cover of ${book.title}`}
                      fill
                      sizes="(min-width: 1024px) 15vw, (min-width: 640px) 30vw, 45vw"
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
                    />

                    <span className="absolute left-0 top-0 bg-[#F7F3EA] dark:bg-[#172820] px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-[#5C675A] dark:text-[#A4C3AC]">
                      New
                    </span>
                  </div>
                </Link>

                <div className="mt-3.5">
                  <p className="line-clamp-1 text-[10px] uppercase tracking-[0.16em] text-[#A17A5B] dark:text-[#C99A73]">
                    {book.category || "Others"}
                  </p>

                  <h3 className="mt-1.5 font-display text-[16px] leading-[1.3] font-medium text-[#1E3A2C] dark:text-[#F5F1E8]">
                    <Link
                      href={`/all-books/${book._id}`}
                      className="line-clamp-2 transition-colors group-hover:text-[#C26246]"
                    >
                      {book.title}
                    </Link>
                  </h3>

                  <p className="mt-1 line-clamp-1 text-[12px] text-[#8A8574] dark:text-[#A9A294]">
                    by {book.author || "Unknown author"}
                  </p>

                  <Link
                    href={`/all-books/${book._id}`}
                    className="mt-2.5 inline-flex items-center gap-1.5 text-[11px] font-medium text-[#22392C] dark:text-[#E9E4D8] transition-colors hover:text-[#C26246]"
                  >
                    View details
                    <ArrowUpRight
                      className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </Link>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          <div className="mt-9 border border-dashed border-[#D8D2C4] dark:border-[#34503F] bg-[#FFFDF6] dark:bg-[#20372B] px-6 py-14 text-center lg:mt-11">
            <BookOpen
              className="mx-auto size-9 text-[#8FA36A] dark:text-[#A4C3AC]"
              strokeWidth={1.3}
              aria-hidden="true"
            />
            <h3 className="mt-4 font-display text-[22px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
              The new shelf is still filling up.
            </h3>
            <p className="mx-auto mt-2 max-w-[360px] text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              Share a book from your own collection and be the first name on the
              spine.
            </p>
            <Link
              href="/add-book"
              className="group mt-6 inline-flex h-11 items-center gap-3 bg-[#22392C] px-6 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/40 dark:focus-visible:ring-[#F4F1E7]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:focus-visible:ring-offset-[#20372B]"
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

        {/* See all books */}
        {books.length > 0 && (
          <div className="mt-10 flex justify-center lg:mt-12">
            <Link
              href="/all-books"
              className="group inline-flex h-11 items-center gap-3 bg-[#22392C] px-6 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EA] dark:focus-visible:ring-offset-[#172820]"
            >
              See all books
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default NewArrivals;

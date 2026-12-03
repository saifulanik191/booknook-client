import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const categories = [
  {
    id: "fiction",
    title: "Fiction",
    caption: "A world of what-ifs",
    image: "/images/category-fiction.jpg",
    alt: "A stone castle gatehouse rising out of the morning fog.",
  },
  {
    id: "history",
    title: "History",
    caption: "Then, and how we got here",
    image: "/images/category-history.jpg",
    alt: "Stacks of faded vintage photographs and old paper keepsakes.",
  },
  {
    id: "science",
    title: "Science",
    caption: "Curiosity, answered",
    image: "/images/category-science.jpg",
    alt: "Clear laboratory beakers and flasks filled with water.",
  },
  {
    id: "productivity",
    title: "Productivity",
    caption: "A clearer way forward",
    image: "/images/category-productivity.jpg",
    alt: "A quiet desk with an open notebook, a coffee cup and a laptop.",
  },
];

const pad = (value) => String(value).padStart(2, "0");

const Categories = () => {
  return (
    <section
      id="categories"
      className="scroll-mt-20 bg-[#F7F3EA] dark:bg-[#172820] text-[#22392C] dark:text-[#E9E4D8]"
    >
      <div className="page-shell py-14 sm:py-16 lg:py-20">
        {/* Header */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#C26246]" />
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C675A] dark:text-[#A4C3AC]">
                Wander a little
              </p>
            </div>

            <h2 className="mt-5 max-w-[640px] font-display text-[clamp(2.3rem,3.8vw,3.5rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#1E3A2C] dark:text-[#F5F1E8]">
              Find your{" "}
              <span className="italic text-[#C26246] dark:text-[#D98A64]">kind</span> of story.
            </h2>

            <p className="mt-4 text-[14px] leading-[1.8] text-[#6E7568] dark:text-[#C8B8A5]">
              Follow a thread. See where it takes you.
            </p>
          </div>

          <p className="hidden max-w-[190px] text-[12px] leading-[1.9] text-[#8A8574] dark:text-[#A9A294] sm:block lg:pb-1 lg:text-right">
            A shelf for every sort
            <br />
            of curious mind.
          </p>
        </div>

        {/* Category cards */}
        <div className="mt-9 grid gap-3 sm:mt-10 sm:gap-4 lg:grid-cols-2">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              href={`/all-books?category=${category.id}`}
              className="group relative isolate flex aspect-[4/3] flex-col justify-between overflow-hidden bg-[#22392C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/50 dark:focus-visible:ring-[#A4C3AC]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EA] dark:focus-visible:ring-offset-[#172820] sm:aspect-[5/2]"
            >
              <Image
                src={category.image}
                alt={category.alt}
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.04]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#101B14]/80 via-[#101B14]/25 to-[#101B14]/20 transition-colors duration-500 group-hover:from-[#101B14]/85" />

              <div className="relative flex items-start justify-between p-5 sm:p-6">
                <span className="text-[11px] tracking-[0.2em] text-[#F7F3EA]/75">
                  {pad(index + 1)} / {pad(categories.length)}
                </span>
              </div>

              <div className="relative flex items-end justify-between gap-4 p-5 sm:p-6">
                <div>
                  <p className="text-[12px] leading-snug text-[#F7F3EA]/80">
                    {category.caption}
                  </p>
                  <h3 className="mt-2 font-display text-[clamp(1.6rem,2.4vw,2.15rem)] leading-none font-normal tracking-[-0.01em] text-[#FFFDF6]">
                    {category.title}
                  </h3>
                </div>

                <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#F7F3EA]/60 text-[#F7F3EA] transition-colors duration-300 group-hover:border-[#F7F3EA] group-hover:bg-[#F7F3EA] group-hover:text-[#22392C]">
                  <ArrowUpRight
                    className="size-[18px] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                    strokeWidth={1.5}
                  />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;

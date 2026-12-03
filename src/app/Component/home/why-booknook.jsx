import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Bookmark,
  BookOpen,
  Repeat2,
} from "lucide-react";

const steps = [
  {
    number: "01",
    icon: BookOpen,
    title: "Add a book",
    description:
      "Share a book from your own shelf. Someone out there is waiting to read it.",
    href: "/add-book",
  },
  {
    number: "02",
    icon: Bookmark,
    title: "Borrow a book",
    description:
      "Find something that catches your eye and take it home for a little while.",
    href: "/all-books",
  },
  {
    number: "03",
    icon: Repeat2,
    title: "Pass it along",
    description:
      "Return it when you're done, so another curious reader can find their way in.",
    href: "/my-borrows",
  },
];

const WhyBookNook = () => {
  return (
    <section
      id="how-it-works"
      className="scroll-mt-20 bg-[#22392C] text-[#F2EFE6]"
    >
      <div className="page-shell py-14 sm:py-16 lg:py-24">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20 xl:gap-24">
          {/* Copy */}
          <div>
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#C97B5C]" />
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#A9B6A5]">
                The BookNook way
              </p>
            </div>

            <h2 className="mt-6 max-w-[460px] font-display text-[clamp(2.2rem,4vw,3.5rem)] leading-[1.08] font-medium tracking-[-0.01em] text-[#F4F1E7] lg:mt-8">
              One good read
              <span className="block">
                leads to{" "}
                <span className="italic text-[#C97B5C]">another.</span>
              </span>
            </h2>

            <p className="mt-7 max-w-[380px] text-[14px] leading-[1.9] text-[#B7C3B2] lg:mt-9">
              <span className="block">
                We believe the best books don&apos;t belong on a shelf.
              </span>
              <span className="block">
                They belong in someone&apos;s hands.
              </span>
            </p>

            <Link
              href="/signup"
              className="group mt-9 inline-flex h-12 items-center gap-8 bg-[#F4F1E7] px-6 text-[13px] font-medium text-[#22392C] transition-colors hover:bg-[#FFFDF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F4F1E7]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#22392C] lg:mt-11"
            >
              Join the circle
              <ArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </Link>
          </div>

          {/* Steps */}
          <ul className="divide-y divide-[#F4F1E7]/15 border-y border-[#F4F1E7]/15">
            {steps.map((step) => {
              const Icon = step.icon;

              return (
                <li key={step.number}>
                  <Link
                    href={step.href}
                    className="group grid grid-cols-[auto_auto_1fr_auto] items-center gap-3 py-6 focus-visible:outline-none sm:gap-5 lg:py-7"
                  >
                    <span className="text-[10px] tracking-[0.14em] text-[#F4F1E7]/45">
                      {step.number}
                    </span>

                    <span className="flex size-10 shrink-0 items-center justify-center rounded-full border border-[#F4F1E7]/25 text-[#E8E4D8]/80 transition-colors duration-300 group-hover:border-[#C97B5C] group-hover:text-[#C97B5C] group-focus-visible:border-[#C97B5C] sm:size-11">
                      <Icon className="size-[18px]" strokeWidth={1.4} />
                    </span>

                    <span className="min-w-0">
                      <span className="font-display text-[19px] leading-tight text-[#F4F1E7] transition-colors duration-300 group-hover:text-[#E7D9C6] sm:text-[21px]">
                        {step.title}
                      </span>
                      <span className="mt-1.5 block text-[12.5px] leading-[1.7] text-[#A9B6A5] sm:text-[13px]">
                        {step.description}
                      </span>
                    </span>

                    <ArrowUpRight
                      className="size-4 text-[#C97B5C] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      strokeWidth={1.5}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default WhyBookNook;

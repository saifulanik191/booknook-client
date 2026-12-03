"use client";

import { useEffect, useId, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  useCarousel,
} from "@/components/ui/carousel";

const slides = [
  {
    id: "reading-room",
    eyebrow: "A good book finds its way",
    title: ["Stories are better", "when they're"],
    accent: "shared.",
    description:
      "A little neighborhood library, made by readers. Pass along a favorite, discover your next one, and let good stories keep moving.",
    tag: "A slower kind of reading",
    image: "/images/booknook-reading-room.png",
    alt: "A sunlit reading room with a leather armchair, an open book on a wooden table, and floor-to-ceiling bookshelves.",
  },
  {
    id: "shelves",
    eyebrow: "Every shelf hides a story",
    title: ["Every shelf holds", "a story worth"],
    accent: "opening.",
    description:
      "Wander through shelves built by people who love to read. Borrow what catches your eye and bring it back once the last page turns.",
    tag: "Shelves worth getting lost in",
    image: "/images/photo-1507842217343-583bb7270b66.avif",
    alt: "Tall wooden bookshelves packed with books inside a warm, quiet library.",
  },
  {
    id: "readers",
    eyebrow: "One book, many hands",
    title: ["Good stories are", "meant to be"],
    accent: "passed on.",
    description:
      "List the books you're ready to let go of, borrow the ones you're curious about, and keep the whole neighborhood reading in a loop.",
    tag: "Shared from reader to reader",
    image: "/images/photo-1509021436665-8f07dbf5bf1d.avif",
    alt: "Rows of books on display, waiting for their next reader.",
  },
];

const pad = (value) => String(value).padStart(2, "0");

function ShareBadge() {
  const pathId = useId().replace(/[^a-zA-Z0-9_-]/g, "");

  return (
    <div className="absolute right-4 top-4 z-10 flex size-20 items-center justify-center rounded-full border border-[#DED6C4] bg-[#F7F3EA] text-[#22392C] shadow-[0_2px_18px_rgba(34,57,44,0.12)] dark:border-[#34503F] dark:bg-[#172820] dark:text-[#E9E4D8] sm:right-5 sm:top-5 sm:size-24">
      <svg
        viewBox="0 0 100 100"
        aria-hidden="true"
        className="absolute inset-0 size-full animate-[spin_26s_linear_infinite]"
      >
        <defs>
          <path
            id={pathId}
            d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
          />
        </defs>
        <text
          className="fill-[#4A5A4A] text-[8px] uppercase dark:fill-[#A4C3AC]"
          style={{ letterSpacing: "0.32em" }}
        >
          <textPath href={`#${pathId}`} startOffset="0">
            Read · Share · Repeat ·
          </textPath>
        </text>
      </svg>

      <span className="font-display text-[13px] italic">Share</span>
    </div>
  );
}

function SlideNav({ count }) {
  const { api, scrollPrev, scrollNext } = useCarousel();
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!api) return;

    const sync = () => setActive(api.selectedScrollSnap());

    sync();
    api.on("select", sync);
    api.on("reInit", sync);

    return () => {
      api.off("select", sync);
      api.off("reInit", sync);
    };
  }, [api]);

  return (
    <div className="flex items-center gap-4">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={scrollPrev}
          aria-label="Previous story"
          className="flex size-9 items-center justify-center rounded-full border border-[#D8D0BE] dark:border-[#3A5747] text-[#22392C] dark:text-[#E9E4D8] transition-colors hover:border-[#22392C] hover:bg-[#22392C] hover:text-[#F7F3EA] dark:hover:border-[#F4F1E7] dark:hover:bg-[#F4F1E7] dark:hover:text-[#172820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EA] dark:focus-visible:ring-offset-[#172820]"
        >
          <ChevronLeft className="size-4" strokeWidth={1.6} />
        </button>

        <p
          aria-live="polite"
          className="min-w-20 text-center text-[11px] tracking-[0.22em] text-[#22392C] dark:text-[#E9E4D8]"
        >
          <span>{pad(active + 1)}</span>
          <span className="mx-2 text-[#A69D88] dark:text-[#8C8578]">—</span>
          <span className="text-[#8A8574] dark:text-[#A9A294]">{pad(count)}</span>
        </p>

        <button
          type="button"
          onClick={scrollNext}
          aria-label="Next story"
          className="flex size-9 items-center justify-center rounded-full border border-[#D8D0BE] dark:border-[#3A5747] text-[#22392C] dark:text-[#E9E4D8] transition-colors hover:border-[#22392C] hover:bg-[#22392C] hover:text-[#F7F3EA] dark:hover:border-[#F4F1E7] dark:hover:bg-[#F4F1E7] dark:hover:text-[#172820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EA] dark:focus-visible:ring-offset-[#172820]"
        >
          <ChevronRight className="size-4" strokeWidth={1.6} />
        </button>
      </div>
    </div>
  );
}

const Banner = () => {
  return (
    <section className="bg-[#F7F3EA] dark:bg-[#172820] text-[#22392C] dark:text-[#E9E4D8]">
      <div className="page-shell py-12 sm:py-14 lg:py-14 xl:py-16">
        <Carousel
          opts={{ loop: true, align: "start" }}
          className="w-full"
          aria-label="Featured stories"
        >
          <CarouselContent className="ml-0">
            {slides.map((slide, index) => (
              <CarouselItem key={slide.id} className="pl-0">
                <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16 xl:gap-20">
                  {/* Copy */}
                  <div className="flex flex-col pt-2 lg:pt-6">
                    <div className="flex items-center gap-3">
                      <span className="h-px w-7 bg-[#C26246]" />
                      <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C675A] dark:text-[#A4C3AC]">
                        {slide.eyebrow}
                      </p>
                    </div>

                    <h1 className="mt-7 max-w-[560px] font-display text-[clamp(2.6rem,4.4vw,3.8rem)] 2xl:text-[4.4rem] leading-[1.05] font-medium tracking-[-0.02em] text-[#1E3A2C] dark:text-[#F5F1E8] lg:mt-9">
                      {slide.title.map((line) => (
                        <span key={line} className="block">
                          {line}
                        </span>
                      ))}
                      <span className="block italic text-[#C26246] dark:text-[#D98A64]">
                        {slide.accent}
                      </span>
                    </h1>

                    <p className="mt-6 max-w-[430px] text-[14px] leading-[1.9] text-[#6E7568] dark:text-[#C8B8A5] lg:mt-9">
                      {slide.description}
                    </p>

                    <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 lg:mt-11">
                      <Link
                        href="/all-books"
                        className="group inline-flex h-[52px] items-center gap-8 bg-[#22392C] px-6 text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F3EA] dark:focus-visible:ring-offset-[#172820]"
                      >
                        Browse the shelves
                        <ArrowRight
                          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                          strokeWidth={1.6}
                        />
                      </Link>

                      <Link
                        href="#how-it-works"
                        className="group inline-flex items-center gap-2 border-b border-[#22392C]/25 pb-1 text-[13px] font-medium dark:border-[#F4F1E7]/25 text-[#22392C] dark:text-[#E9E4D8] transition-colors hover:border-[#22392C] dark:hover:border-[#F4F1E7]"
                      >
                        How it works
                        <ArrowDown
                          className="size-3.5 transition-transform duration-300 group-hover:translate-y-0.5"
                          strokeWidth={1.6}
                        />
                      </Link>
                    </div>
                  </div>

                  {/* Visual */}
                  <div className="group relative aspect-[4/3] w-full overflow-hidden bg-[#E7E1D2] dark:bg-[#223A2D] lg:aspect-[63/50]">
                    <Image
                      src={slide.image}
                      alt={slide.alt}
                      fill
                      priority={index === 0}
                      sizes="(min-width: 1024px) 52vw, 100vw"
                      className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
                    />

                    <ShareBadge />

                    <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-[#F7F3EA] dark:bg-[#172820] px-3 py-2 text-[11px] tracking-[0.04em] text-[#3E4A3C] dark:text-[#C8B8A5]">
                      <span className="size-1.5 rounded-full bg-[#8FA36A]" />
                      {slide.tag}
                    </div>
                  </div>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>

          {/* Slide controls */}
          <div className="mt-8 grid gap-6 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.3fr)] lg:gap-16 xl:gap-20">
            <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between lg:flex-col lg:items-start lg:gap-6 xl:flex-row xl:items-center xl:justify-between">
              <p className="flex items-center gap-2.5 text-[11px] tracking-[0.06em] text-[#5C675A] dark:text-[#A4C3AC]">
                <span className="size-1.5 shrink-0 rounded-full bg-[#8FA36A]" />
                A community of curious readers
              </p>

              <SlideNav count={slides.length} />
            </div>
          </div>
        </Carousel>
      </div>
    </section>
  );
};

export default Banner;

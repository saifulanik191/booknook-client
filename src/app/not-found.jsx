import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[70vh] items-center justify-center bg-[#F7F5EF] px-6 py-20 text-[#20382D]">
      <div className="w-full max-w-2xl text-center">
        {/* Small Label */}
        <div className="mb-8 flex items-center justify-center gap-3">
          <span className="h-px w-7 bg-[#C46B4F]" />
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#77786C]">
            A little detour
          </p>
          <span className="h-px w-7 bg-[#C46B4F]" />
        </div>

        {/* Book Icon */}
        <div className="mx-auto mb-7 flex size-14 items-center justify-center rounded-full border border-[#DCD9CE]">
          <BookOpen size={23} strokeWidth={1.3} className="text-[#C46B4F]" />
        </div>

        {/* 404 */}
        <h1 className="font-display text-[clamp(6rem,16vw,11rem)] leading-[0.85] font-medium tracking-[-0.07em] text-[#20382D]">
          404<span className="text-[#C46B4F]">.</span>
        </h1>

        {/* Heading */}
        <h2 className="mt-9 font-display text-[clamp(1.8rem,4vw,2.8rem)] leading-tight tracking-[-0.03em]">
          Looks like this story
          <br />
          <span className="italic text-[#C46B4F]">
            hasn&rsquo;t been written yet.
          </span>
        </h2>

        {/* Description */}
        <p className="mx-auto mt-5 max-w-md text-[13px] leading-[1.9] text-[#77786C]">
          The page you&rsquo;re looking for may have wandered off the shelf, or
          perhaps it never existed. Let&rsquo;s find you another good read.
        </p>

        {/* Back to Home */}
        <Link
          href="/"
          className="group mt-9 inline-flex h-12 items-center gap-3 bg-[#20382D] px-7 text-[12px] font-medium tracking-wide text-[#F7F5EF] transition-colors duration-300 hover:bg-[#C46B4F] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C46B4F] focus-visible:ring-offset-4"
        >
          <ArrowLeft
            size={15}
            strokeWidth={1.6}
            className="transition-transform duration-300 group-hover:-translate-x-1"
          />
          Back to home
          <ArrowUpRight
            size={14}
            strokeWidth={1.5}
            className="ml-1 opacity-60"
          />
        </Link>

        {/* Bottom Note */}
        <div className="mt-16 border-t border-[#E5E1D7] pt-6">
          <p className="text-[10px] tracking-[0.08em] text-[#969387]">
            BOOKNOOK · EVERY BOOK HAS A PLACE
          </p>
        </div>
      </div>
    </main>
  );
}

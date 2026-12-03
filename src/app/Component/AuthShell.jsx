import Image from "next/image";

export default function AuthShell({
  eyebrow,
  headline,
  accent,
  description,
  imageSrc,
  imageAlt,
  badge,
  features = [],
  panelEyebrow,
  panelTitle,
  panelDescription,
  footer,
  children,
}) {
  return (
    <main className="flex-1 bg-[#F7F3EA] dark:bg-[#172820] text-[#22392C] dark:text-[#E9E4D8]">
      <section className="page-shell py-10 sm:py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 xl:gap-20">
          {/* Brand story */}
          <div className="lg:sticky lg:top-10">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#C26246]" />
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C675A] dark:text-[#A4C3AC]">
                {eyebrow}
              </p>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.3rem,3.8vw,3.2rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#1E3A2C] dark:text-[#F5F1E8]">
              {headline}
              <span className="italic text-[#C26246] dark:text-[#D98A64]"> {accent}</span>
            </h1>

            <p className="mt-5 text-[14px] leading-[1.9] text-[#6E7568] dark:text-[#C8B8A5]">
              {description}
            </p>

            <div className="group relative mt-7 hidden aspect-[4/3] w-full overflow-hidden bg-[#E7E1D2] dark:bg-[#223A2D] sm:block">
              <Image
                src={imageSrc}
                alt={imageAlt}
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
              />

              <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-[#F7F3EA] dark:bg-[#172820] px-3 py-2 text-[11px] tracking-[0.04em] text-[#3E4A3C] dark:text-[#C8B8A5]">
                <span className="size-1.5 rounded-full bg-[#8FA36A]" />
                {badge}
              </div>
            </div>

            {features.length > 0 && (
              <ul className="mt-7 hidden divide-y divide-[#22392C]/10 border-y border-[#22392C]/10 dark:divide-[#F4F1E7]/10 dark:border-[#F4F1E7]/10 lg:block">
                {features.map((feature) => (
                  <li key={feature.number} className="flex gap-4 py-3.5">
                    <span className="pt-0.5 text-[10px] tracking-[0.14em] text-[#A69D88] dark:text-[#8C8578]">
                      {feature.number}
                    </span>
                    <p className="text-[12.5px] leading-[1.7] text-[#6E7568] dark:text-[#C8B8A5]">
                      {feature.text}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Form panel */}
          <div className="w-full">
            <div className="border border-[#E5DECD] dark:border-[#34503F] bg-[#FFFDF6] dark:bg-[#20372B] p-5 shadow-[0_2px_28px_rgba(34,57,44,0.06)] sm:p-7 lg:p-9">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#E5DECD] dark:border-[#34503F] pb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-[#A69D88] dark:text-[#8C8578]">
                    {panelEyebrow}
                  </p>
                  <h2 className="mt-2 font-display text-[22px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
                    {panelTitle}
                  </h2>
                  {panelDescription && (
                    <p className="mt-1.5 text-[13px] leading-normal text-[#6E7568] dark:text-[#C8B8A5]">
                      {panelDescription}
                    </p>
                  )}
                </div>
                <span className="shrink-0 text-[10px] tracking-[0.14em] text-[#A69D88] dark:text-[#8C8578]">
                  01 / 01
                </span>
              </div>

              <div className="mt-6">{children}</div>
            </div>

            {footer && (
              <div className="mt-5 px-4 text-center text-xs leading-relaxed text-[#8A8574] dark:text-[#A9A294]">
                {footer}
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}

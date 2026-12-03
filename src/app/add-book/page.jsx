"use client";

import { useState } from "react";
import Image from "next/image";
import {
  ChevronDownIcon,
  Loader2Icon,
  MinusIcon,
  PlusIcon,
} from "lucide-react";

import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/toast";
import { authClient } from "@/lib/auth-client";
import { cn } from "@/lib/utils";

const API_URL = "http://localhost:8000/add-book";

const categories = ["Fiction", "Science", "History", "Productivity", "Others"];

const tips = [
  {
    number: "01",
    text: "Start with the title and author, exactly as they appear on the cover.",
  },
  {
    number: "02",
    text: "Paste a direct image link so your cover shows up crisp and clear.",
  },
  {
    number: "03",
    text: "Set your total copies — lend them all, or keep one for yourself.",
  },
];

const inputClass =
  "h-10 rounded-md border-[#D8D2C4] dark:border-[#34503F] bg-white dark:bg-[#1B2E24] px-3 text-sm text-[#2B2B26] dark:text-[#E9E4D8] placeholder:text-[#A39C8D] dark:placeholder:text-[#7F8C7A] focus-visible:border-[#22392C] dark:focus-visible:border-[#8FA36A] focus-visible:ring-[#22392C]/15 dark:focus-visible:ring-[#8FA36A]/20";

const readOnlyClass =
  "h-10 rounded-md border-[#E5DECD] dark:border-[#34503F] bg-[#F6F1E7] dark:bg-[#1F3529] px-3 text-sm text-[#6E7568] dark:text-[#C8B8A5] placeholder:text-[#8A8574] focus-visible:border-[#E5DECD] focus-visible:ring-0";

const stepButtonClass =
  "flex size-10 shrink-0 items-center justify-center rounded-md border border-[#D8D2C4] dark:border-[#34503F] bg-[#F7F3EA] dark:bg-[#172820] text-[#22392C] dark:text-[#E9E4D8] transition-colors hover:border-[#22392C] hover:bg-[#22392C] hover:text-[#F7F3EA] dark:hover:border-[#F4F1E7] dark:hover:bg-[#F4F1E7] dark:hover:text-[#172820] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/30 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:focus-visible:ring-offset-[#20372B] disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#D8D2C4] disabled:hover:bg-[#F7F3EA] disabled:hover:text-[#22392C] dark:disabled:hover:border-[#34503F] dark:disabled:hover:bg-[#172820] dark:disabled:hover:text-[#E9E4D8]";

export default function AddBookPage() {
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [copies, setCopies] = useState("1");

  const stepCopies = (delta) => {
    const current = Number(copies) || 1;
    setCopies(String(Math.min(99, Math.max(1, current + delta))));
  };

  const handleCopiesChange = (event) => {
    setCopies(event.target.value.replace(/\D/g, "").slice(0, 2));
  };

  const handleCopiesBlur = () => {
    const value = Number(copies);

    if (!copies || Number.isNaN(value) || value < 1) {
      setCopies("1");
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    if (!user) {
      toast.add({
        type: "error",
        title: "Please sign in",
        description: "You need an account to add a book to the shelf.",
      });
      return;
    }

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    setIsSubmitting(true);

    try {
      const res = await fetch(API_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(result.message || "Could not add the book.");
      }
      console.log(result);

      form.reset();
      setCopies("1");

      toast.add({
        type: "success",
        title: "Book added",
        description: `"${data.title}" was added successfully.`,
      });
    } catch (error) {
      toast.add({
        type: "error",
        title: "Something went wrong",
        description: error.message || "Could not add the book.",
      });
    } finally {
      setIsSubmitting(false);
    }
    console.log(data);
  };

  return (
    <main className="flex-1 bg-[#F7F3EA] dark:bg-[#172820] text-[#22392C] dark:text-[#E9E4D8]">
      <section className="page-shell py-10 sm:py-12 lg:py-16">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 xl:gap-20">
          {/* Copy + visual */}
          <div className="lg:sticky lg:top-10">
            <div className="flex items-center gap-3">
              <span className="h-px w-7 bg-[#C26246]" />
              <p className="text-[11px] uppercase tracking-[0.18em] text-[#5C675A] dark:text-[#A4C3AC]">
                From your shelf
              </p>
            </div>

            <h1 className="mt-6 font-display text-[clamp(2.3rem,3.8vw,3.2rem)] leading-[1.06] font-medium tracking-[-0.02em] text-[#1E3A2C] dark:text-[#F5F1E8]">
              Share a book, keep the story
              <span className="italic text-[#C26246] dark:text-[#D98A64]">
                {" "}
                moving.
              </span>
            </h1>

            <p className="mt-5  text-[14px] leading-[1.9] text-[#6E7568] dark:text-[#C8B8A5]">
              Add a title from your own collection and tell us how many copies
              you can pass along. Someone nearby is already looking for their
              next read.
            </p>

            <div className="group relative mt-7 aspect-[4/3] w-full overflow-hidden bg-[#E7E1D2] dark:bg-[#223A2D]">
              <Image
                src="/images/booknook-reading-room.png"
                alt="A sunlit reading room with a leather armchair, an open book on a wooden table, and floor-to-ceiling bookshelves."
                fill
                priority
                sizes="(min-width: 1024px) 40vw, 100vw"
                className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.03]"
              />

              <div className="absolute bottom-4 left-4 flex items-center gap-2 bg-[#F7F3EA] dark:bg-[#172820] px-3 py-2 text-[11px] tracking-[0.04em] text-[#3E4A3C] dark:text-[#C8B8A5]">
                <span className="size-1.5 rounded-full bg-[#8FA36A]" />
                Shared from reader to reader
              </div>
            </div>

            <ul className="mt-7 hidden divide-y divide-[#22392C]/10 border-y border-[#22392C]/10 dark:divide-[#F4F1E7]/10 dark:border-[#F4F1E7]/10 lg:block">
              {tips.map((tip) => (
                <li key={tip.number} className="flex gap-4 py-3.5">
                  <span className="pt-0.5 text-[10px] tracking-[0.14em] text-[#A69D88] dark:text-[#8C8578]">
                    {tip.number}
                  </span>
                  <p className="text-[12.5px] leading-[1.7] text-[#6E7568] dark:text-[#C8B8A5]">
                    {tip.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          {/* Form */}
          <div className=" border border-[#E5DECD] dark:border-[#34503F] bg-[#FFFDF6] dark:bg-[#20372B] p-5 shadow-[0_2px_28px_rgba(34,57,44,0.06)] sm:p-7 lg:p-9">
            <div className="flex items-baseline justify-between gap-4 border-b border-[#E5DECD] dark:border-[#34503F] pb-5">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#A69D88] dark:text-[#8C8578]">
                  Book details
                </p>
                <h2 className="mt-2 font-display text-[22px] leading-tight text-[#1E3A2C] dark:text-[#F5F1E8]">
                  Add a new book
                </h2>
              </div>
              <span className="text-[10px] tracking-[0.14em] text-[#A69D88] dark:text-[#8C8578]">
                01 / 01
              </span>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="title">Book Title</FieldLabel>
                  <Input
                    id="title"
                    name="title"
                    placeholder="The Night Circus"
                    className={inputClass}
                    required
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="author">Author Name</FieldLabel>
                  <Input
                    id="author"
                    name="author"
                    placeholder="Erin Morgenstern"
                    className={inputClass}
                    required
                  />
                </Field>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="category">Category</FieldLabel>
                  <div className="relative">
                    <select
                      id="category"
                      name="category"
                      defaultValue="Fiction"
                      className="h-10 w-full appearance-none rounded-md border border-[#D8D2C4] dark:border-[#34503F] bg-white dark:bg-[#1B2E24] px-3 pr-9 text-sm text-[#2B2B26] dark:text-[#E9E4D8] outline-none focus-visible:border-[#22392C] dark:focus-visible:border-[#8FA36A] focus-visible:ring-3 focus-visible:ring-[#22392C]/15 dark:focus-visible:ring-[#8FA36A]/20"
                    >
                      {categories.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    <ChevronDownIcon
                      className="pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2 text-[#6E7568] dark:text-[#C8B8A5]"
                      aria-hidden="true"
                    />
                  </div>
                </Field>

                <Field>
                  <FieldLabel htmlFor="totalCopies">Total Copies</FieldLabel>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => stepCopies(-1)}
                      disabled={Number(copies) <= 1}
                      aria-label="Decrease total copies"
                      className={stepButtonClass}
                    >
                      <MinusIcon className="size-4" strokeWidth={1.8} />
                    </button>

                    <Input
                      id="totalCopies"
                      name="totalCopies"
                      type="number"
                      inputMode="numeric"
                      min={1}
                      max={99}
                      value={copies}
                      onChange={handleCopiesChange}
                      onBlur={handleCopiesBlur}
                      className={cn(
                        inputClass,
                        "flex-1 text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none",
                      )}
                      required
                    />

                    <button
                      type="button"
                      onClick={() => stepCopies(1)}
                      disabled={Number(copies) >= 99}
                      aria-label="Increase total copies"
                      className={stepButtonClass}
                    >
                      <PlusIcon className="size-4" strokeWidth={1.8} />
                    </button>
                  </div>
                  <p className="text-xs text-[#8A8574] dark:text-[#A9A294]">
                    How many copies can you share?
                  </p>
                </Field>
              </div>

              <Field>
                <FieldLabel htmlFor="image">Book Image URL</FieldLabel>
                <Input
                  id="image"
                  name="image"
                  type="url"
                  placeholder="https://example.com/book-cover.jpg"
                  className={inputClass}
                  required
                />
                <p className="text-xs text-[#8A8574] dark:text-[#A9A294]">
                  Paste a direct image link from ImgBB, Postimage, or anywhere
                  else.
                </p>
              </Field>

              <Field>
                <FieldLabel htmlFor="description">Short Description</FieldLabel>
                <Textarea
                  id="description"
                  name="description"
                  placeholder="What is this book about?"
                  className="min-h-[96px] rounded-md border-[#D8D2C4] dark:border-[#34503F] bg-white dark:bg-[#1B2E24] px-3 py-2 text-sm text-[#2B2B26] dark:text-[#E9E4D8] placeholder:text-[#A39C8D] dark:placeholder:text-[#7F8C7A] focus-visible:border-[#22392C] dark:focus-visible:border-[#8FA36A] focus-visible:ring-[#22392C]/15 dark:focus-visible:ring-[#8FA36A]/20"
                  required
                />
              </Field>

              <div className="grid gap-5 sm:grid-cols-2">
                <Field>
                  <FieldLabel htmlFor="userName">User Name</FieldLabel>
                  <Input
                    id="userName"
                    name="userName"
                    key={`userName-${user?.id ?? "guest"}`}
                    defaultValue={user?.name ?? ""}
                    placeholder={isPending ? "Loading..." : "Your name"}
                    className={readOnlyClass}
                    readOnly
                  />
                </Field>

                <Field>
                  <FieldLabel htmlFor="userEmail">User Email</FieldLabel>
                  <Input
                    id="userEmail"
                    name="userEmail"
                    type="email"
                    key={`userEmail-${user?.id ?? "guest"}`}
                    defaultValue={user?.email ?? ""}
                    placeholder={isPending ? "Loading..." : "Your email"}
                    className={readOnlyClass}
                    readOnly
                  />
                </Field>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-1 flex h-12 w-full items-center justify-center gap-2 bg-[#22392C] text-[13px] font-medium text-[#F7F3EA] transition-colors hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#22392C]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:focus-visible:ring-offset-[#20372B] disabled:cursor-not-allowed disabled:opacity-70"
              >
                {isSubmitting && (
                  <Loader2Icon className="size-4 animate-spin" />
                )}
                {isSubmitting ? "Adding book..." : "Add Book"}
              </button>
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
  FieldSeparator,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";

import AuthShell from "@/app/Component/AuthShell";

const inputClass =
  "h-11 w-full rounded-md border-[#D8D2C4] dark:border-[#34503F] bg-white dark:bg-[#1B2E24] px-3 text-sm text-[#2B2B26] dark:text-[#E9E4D8] placeholder:text-[#A39C8D] dark:placeholder:text-[#7F8C7A] focus-visible:border-[#22392C] dark:focus-visible:border-[#8FA36A] focus-visible:ring-[#22392C]/15 dark:focus-visible:ring-[#8FA36A]/20";

const labelClass = "text-[13px] font-medium text-[#3E4A3C] dark:text-[#C8B8A5]";

const googleButtonClass =
  "h-11 w-full gap-2 rounded-md border-[#D8D2C4] dark:border-[#34503F] bg-white dark:bg-[#1B2E24] text-[13px] font-medium text-[#22392C] dark:text-[#E9E4D8] hover:bg-[#F6F1E7] hover:text-[#22392C] dark:hover:bg-[#2A4436] dark:hover:text-[#F5F1E8] focus-visible:border-[#22392C] dark:focus-visible:border-[#8FA36A] focus-visible:ring-[#22392C]/25 dark:focus-visible:ring-[#8FA36A]/20";

const submitButtonClass =
  "mt-1 h-12 w-full rounded-md bg-[#22392C] text-[13px] font-medium text-[#F7F3EA] hover:bg-[#2E4A38] dark:bg-[#F4F1E7] dark:text-[#172820] dark:hover:bg-[#FFFDF6] focus-visible:border-[#22392C] dark:focus-visible:border-[#8FA36A] focus-visible:ring-[#22392C]/40 focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFDF6] dark:focus-visible:ring-offset-[#20372B] disabled:opacity-70";

const features = [
  {
    number: "01",
    text: "Add the books already waiting on your shelf.",
  },
  {
    number: "02",
    text: "Lend a copy, or keep one for yourself.",
  },
  {
    number: "03",
    text: "Every shared book finds another reader.",
  },
];

export default function RegisterPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailRegister = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries());

    // Image is optional: don't send an empty string to Better Auth.
    if (!user.image) delete user.image;

    try {
      const { error } = await authClient.signUp.email({ ...user });

      if (error) {
        toast.add({
          type: "error",
          title: "Could not create your account",
          description:
            error.message || "Please check your details and try again.",
        });
        return;
      }

      // Signing up also signs the user in, so send them to the app.
      router.replace("/");
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not create your account",
        description: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleRegister = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });

    if (error) {
      toast.add({
        type: "error",
        title: "Could not continue with Google",
        description: error.message || "Please try again.",
      });
    }
  };

  return (
    <AuthShell
      eyebrow="Join the shelf"
      headline="Share the stories you"
      accent="love."
      description="Create an account to add books from your own collection and borrow from readers nearby."
      imageSrc="/images/booknook-reading-room.png"
      imageAlt="A sunlit reading room with a leather armchair, an open book on a wooden table, and floor-to-ceiling bookshelves."
      badge="Reader to reader"
      features={features}
      panelEyebrow="Get started"
      panelTitle="Create an account"
      panelDescription="Register with name and email or Google account"
      footer={
        <>
          By clicking continue, you agree to our{" "}
          <a
            href="#"
            className="text-[#5C675A] dark:text-[#A4C3AC] underline underline-offset-4 hover:text-[#22392C] dark:hover:text-[#F5F1E8]"
          >
            Terms of Service
          </a>{" "}
          and{" "}
          <a
            href="#"
            className="text-[#5C675A] dark:text-[#A4C3AC] underline underline-offset-4 hover:text-[#22392C] dark:hover:text-[#F5F1E8]"
          >
            Privacy Policy
          </a>
          .
        </>
      }
    >
      <form onSubmit={handleEmailRegister}>
        <FieldGroup className="gap-5">
          <Field>
            <Button
              variant="outline"
              type="button"
              className={googleButtonClass}
              onClick={handleGoogleRegister}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="currentColor"
                />
              </svg>
              Continue with Google
            </Button>
          </Field>

          <FieldSeparator className="text-[12px] text-[#8A8574] dark:text-[#A9A294] [&_[data-slot=separator]]:bg-[#E5DECD] *:data-[slot=field-separator-content]:bg-[#FFFDF6] dark:[&_[data-slot=separator]]:bg-[#34503F] dark:*:data-[slot=field-separator-content]:bg-[#20372B]">
            Or continue with
          </FieldSeparator>
          <Field>
            <FieldLabel htmlFor="name" className={labelClass}>
              Name
            </FieldLabel>
            <Input
              id="name"
              type="text"
              name="name"
              placeholder="John Doe"
              className={inputClass}
              required
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="image" className={labelClass}>
              Image URL (optional)
            </FieldLabel>
            <Input
              id="image"
              type="url"
              name="image"
              placeholder="https..."
              className={inputClass}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="email" className={labelClass}>
              Email
            </FieldLabel>
            <Input
              id="email"
              type="email"
              name="email"
              placeholder="m@example.com"
              className={inputClass}
              required
            />
          </Field>

          <Field>
            <div className="flex items-center justify-between gap-2">
              <FieldLabel htmlFor="password" className={labelClass}>
                Password
              </FieldLabel>
            </div>

            <Input
              id="password"
              type="password"
              name="password"
              className={inputClass}
              required
            />
          </Field>

          <Field>
            <Button
              type="submit"
              disabled={isSubmitting}
              className={submitButtonClass}
            >
              {isSubmitting ? "Creating account..." : "Register"}
            </Button>

            <FieldDescription className="pt-2 text-center text-[13px] text-[#6E7568] dark:text-[#C8B8A5]">
              Already have an account?{" "}
              <Link
                href="/login"
                className="font-medium text-[#C26246] dark:text-[#D98A64] underline-offset-4 hover:underline"
              >
                Login
              </Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    </AuthShell>
  );
}

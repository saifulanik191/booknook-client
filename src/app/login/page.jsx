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
    text: "Pick up right where your last chapter ended.",
  },
  {
    number: "02",
    text: "Keep track of the books you've shared and borrowed.",
  },
  {
    number: "03",
    text: "Find your next read from the neighborhood shelf.",
  },
];

export default function LoginPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleEmailLogin = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.target);
    const user = Object.fromEntries(formData.entries());

    try {
      const { error } = await authClient.signIn.email({ ...user });

      if (error) {
        toast.add({
          type: "error",
          title: "Could not sign in",
          description: error.message || "Check your email and password.",
        });
        return;
      }

      router.replace("/");
    } catch (error) {
      toast.add({
        type: "error",
        title: "Could not sign in",
        description: error.message || "Something went wrong. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleGoogleLogin = async () => {
    const { error } = await authClient.signIn.social({
      provider: "google",
      callbackURL: "/",
    });

    if (error) {
      toast.add({
        type: "error",
        title: "Could not sign in with Google",
        description: error.message || "Please try again.",
      });
    }
  };

  return (
    <AuthShell
      eyebrow="Welcome back"
      headline="Return to your"
      accent="reading nook."
      description="Sign in to pick up where you left off, manage the books you share, and keep track of what you've borrowed."
      imageSrc="/images/photo-1507842217343-583bb7270b66.avif"
      imageAlt="Rows of wooden shelves filled with books in a quiet library."
      badge="Back to the shelves"
      features={features}
      panelEyebrow="Account"
      panelTitle="Login to your account"
      panelDescription="Login with email & password or Google account"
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
      <form onSubmit={handleEmailLogin}>
        <FieldGroup className="gap-5">
          <Field>
            <Button
              variant="outline"
              type="button"
              className={googleButtonClass}
              onClick={handleGoogleLogin}
            >
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                <path
                  d="M12.48 10.92v3.28h7.84c-.24 1.84-.853 3.187-1.787 4.133-1.147 1.147-2.933 2.4-6.053 2.4-4.827 0-8.6-3.893-8.6-8.72s3.773-8.72 8.6-8.72c2.6 0 4.507 1.027 5.907 2.347l2.307-2.307C18.747 1.44 16.133 0 12.48 0 5.867 0 .307 5.387.307 12s5.56 12 12.173 12c3.573 0 6.267-1.173 8.373-3.36 2.16-2.16 2.84-5.213 2.84-7.667 0-.76-.053-1.467-.173-2.053H12.48z"
                  fill="currentColor"
                />
              </svg>
              Login with Google
            </Button>
          </Field>

          <FieldSeparator className="text-[12px] text-[#8A8574] dark:text-[#A9A294] [&_[data-slot=separator]]:bg-[#E5DECD] *:data-[slot=field-separator-content]:bg-[#FFFDF6] dark:[&_[data-slot=separator]]:bg-[#34503F] dark:*:data-[slot=field-separator-content]:bg-[#20372B]">
            Or continue with
          </FieldSeparator>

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
              {isSubmitting ? "Signing in..." : "Login"}
            </Button>

            <FieldDescription className="pt-2 text-center text-[13px] text-[#6E7568] dark:text-[#C8B8A5]">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-[#C26246] dark:text-[#D98A64] underline-offset-4 hover:underline"
              >
                Register
              </Link>
            </FieldDescription>
          </Field>
        </FieldGroup>
      </form>
    </AuthShell>
  );
}

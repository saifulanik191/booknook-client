import { Spinner } from "@/components/ui/spinner";

export default function PageLoader({ label = "Loading" }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
      <Spinner className="size-6 text-[#22392C] dark:text-[#F5F1E8]" />
      <p className="text-[11px] uppercase tracking-[0.18em] text-[#8A8574] dark:text-gray-400">
        {label}
      </p>
    </div>
  );
}

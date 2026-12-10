import Link from "next/link";
import { Check } from "lucide-react";

export function CheckboxCta() {
  return (
    <Link
      href="/register"
      className="group inline-flex items-center gap-4 rounded-xl p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-lg border-2 border-blue-400 text-transparent transition group-hover:bg-blue-600 group-hover:text-white group-focus-visible:bg-blue-600 group-focus-visible:text-white">
        <Check className="h-5 w-5" />
      </span>
      <span className="text-2xl font-semibold tracking-tight md:text-4xl">
        Create your first note
      </span>
    </Link>
  );
}

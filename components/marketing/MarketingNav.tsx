import Link from "next/link";
import { BookOpen } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SaveStatus } from "./SaveStatus";

export function MarketingNav() {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed top-0 left-0 right-0 bg-slate-900 mx-auto my-3 flex h-16 max-w-6xl items-center justify-between px-6 border border-slate-700 rounded-4xl z-1"
    >
      <Link
        href="/"
        className="flex items-center gap-2 font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600">
          <BookOpen className="h-5 w-5" />
        </span>
        <span className="text-xl">Marko Polo</span>
      </Link>
      <div className="flex items-center gap-2 sm:gap-4">
        <Link
          href="/mobile"
          className="hidden text-sm text-slate-300 hover:text-blue-400 sm:block"
        >
          Mobile
        </Link>
        <Link
          href="/login"
          className="rounded-3xl bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 sm:px-4"
        >
          Login
        </Link>
        <Link
          href="/register"
          className="rounded-3xl bg-blue-600 px-3 py-2 text-sm font-semibold text-white hover:bg-blue-700 sm:px-4"
        >
          Get started
        </Link>
        <ThemeToggle className="text-slate-400 hover:bg-slate-800 hover:text-slate-100" />
      </div>
    </nav>
  );
}

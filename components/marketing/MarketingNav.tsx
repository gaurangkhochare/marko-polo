import Link from "next/link";
import { Smartphone, LogIn, UserPlus2 } from "lucide-react";
import { ThemeToggle } from "@/components/ThemeToggle";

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
        <span className="text-xl">Marko Polo</span>
      </Link>
      <div className="flex items-center gap-2 sm:gap-4">
        <Link
          href="/mobile"
          className="text-sm md:text-slate-300 text-slate-600 hover:text-blue-400"
        >
          <span className="md:block hidden">Mobile</span>
          <Smartphone className="md:hidden block"/>
        </Link>
        <Link
          href="/login"
          className="rounded-3xl md:bg-blue-600 md:px-3 px-1 md:py-2 text-sm md:text-white text-slate-600 md:hover:bg-blue-700 sm:px-4"
        >
          <span className="md:block hidden">Log In</span>
          <LogIn className="md:hidden block"/>
        </Link>
        <Link
          href="/register"
          className="rounded-3xl md:bg-blue-600 md:px-3 px-1 md:py-2 text-sm md:text-white text-slate-600 md:hover:bg-blue-700 sm:px-4"
        >
          <span className="md:block hidden">Get Started</span>
          <UserPlus2 className="md:hidden block" />
        </Link>
        <ThemeToggle className="text-slate-400 hover:bg-slate-800 hover:text-slate-100" />
      </div>
    </nav>
  );
}

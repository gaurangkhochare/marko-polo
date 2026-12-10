import Link from "next/link";
import { ArrowRight, Check, Cloud, Search, Tags } from "lucide-react";
import { MarketingShell } from "./MarketingShell";
import { MdHeading } from "./MdHeading";
import { Divider } from "./Divider";
import { HeroDemo } from "./HeroDemo";
import { VaultSection } from "./VaultSection";
import { Manifest } from "./Manifest";
import { CheckboxCta } from "./CheckboxCta";

export function Landing() {
  return (
    <MarketingShell className="landing-page">
      <section className="py-16 md:py-24">
        <div className="mb-5 flex flex-wrap gap-2">
          {["#welcome", "#markdown", "#live-preview"].map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-400"
            >
              {tag}
            </span>
          ))}
        </div>
        <MdHeading level={1}>
          Notes that render{" "}
          <span className="font-serif italic">as you write.</span>
        </MdHeading>
        <p className="mt-5 max-w-3xl text-lg leading-8 text-slate-300 md:text-xl">
          A multi-user Markdown workspace with live preview, autosave, tags and
          search. Type on the left, watch it appear on the right.
        </p>
        <div className="mt-10">
          <HeroDemo />
        </div>
      </section>
      <Divider />
      <section aria-labelledby="autosave-h">
        <MdHeading level={2} id="autosave-h">
          Never press save again
        </MdHeading>
        <p className="mt-4 max-w-2xl text-slate-300">
          Write naturally while Marko Polo keeps track of your changes.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            [
              Cloud,
              "Autosave",
              "Changes move from unsaved to saved while you keep writing.",
            ],
            [
              Check,
              "Four clear states",
              "Unsaved, saving, saved and error are visible at a glance.",
            ],
            [
              Search,
              "Find it fast",
              "Search content and filter notes with tags.",
            ],
          ].map(([Icon, title, copy]) => {
            const FeatureIcon = Icon as typeof Cloud;
            return (
              <div
                key={title as string}
                className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
              >
                <FeatureIcon className="h-5 w-5 text-blue-400" />
                <h3 className="mt-4 font-semibold text-slate-100">
                  {title as string}
                </h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">
                  {copy as string}
                </p>
              </div>
            );
          })}
        </div>
      </section>
      <Divider />
      <VaultSection />
      <Divider />
      <section aria-labelledby="manifest-h">
        <MdHeading level={2} id="manifest-h">
          Built in the open
        </MdHeading>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_220px]">
          <Manifest />
          <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
            <Tags className="h-5 w-5 text-blue-400" />
            <p className="mt-4 text-sm text-slate-300">
              The app and this page use the same Markdown preview and design
              palette.
            </p>
          </div>
        </div>
      </section>
      <Divider />
      <CheckboxCta />
      <div className="mt-16 flex flex-col items-start justify-between gap-4 rounded-4xl border border-slate-800 bg-slate-900 px-5 py-4 sm:flex-row sm:items-center">
        <span className="text-sm text-slate-300">
          Marko Polo is also on iOS and Android.
        </span>
        <Link
          href="/mobile"
          className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300"
        >
          Mobile <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </MarketingShell>
  );
}

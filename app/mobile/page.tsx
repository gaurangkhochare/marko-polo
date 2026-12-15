import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Smartphone } from "lucide-react";
import { MarketingShell } from "@/components/marketing/MarketingShell";
import { MdHeading } from "@/components/marketing/MdHeading";
import { Divider } from "@/components/marketing/Divider";
import { PhoneFrame } from "@/components/marketing/PhoneFrame";
import { MOBILE_LINKS } from "@/lib/mobile-links";

export const metadata: Metadata = {
  title: "Marko Polo Mobile",
  description: "Take the same Markdown notes from desktop to iOS and Android.",
  openGraph: {
    title: "Marko Polo Mobile",
    description: "Start on desktop. Continue on your phone.",
  },
};

const SCREENS = [
  {
    src: "/mobile/list.jpg",
    lightSrc: "/mobile/list-light.jpg",
    alt: "Mobile notes list showing search, sorting and note cards",
    caption: "Your notes, tags and filters",
  },
  {
    src: "/mobile/editor.jpg",
    lightSrc: "/mobile/editor-light.jpg",
    alt: "Mobile Markdown editor showing note tags, formatting tools and note content",
    caption: "Write in a focused editor",
  },
  {
    src: "/mobile/preview.jpg",
    lightSrc: "/mobile/preview-light.jpg",
    alt: "Mobile Markdown preview showing formatted note content",
    caption: "Review the rendered note",
  },
];

export default function MobilePage() {
  return (
    <MarketingShell className="mobile-page">
      <section className="mt-4 pt-20 md:pt-24">
        <div className="mb-5 flex items-center gap-2">
          <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-400">
            #mobile
          </span>
          <span className="rounded-full border border-slate-800 bg-slate-900 px-3 py-1 font-mono text-xs text-slate-400">
            #same-notes
          </span>
        </div>
        <MdHeading level={1}>
          Start on desktop. Continue on your phone.
        </MdHeading>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-300">
          The same account and the same Markdown notes, wherever you need to
          write.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {MOBILE_LINKS.ios ? (
            <Link
              href={MOBILE_LINKS.ios}
              className="h-12 rounded-3xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-950"
            >
              Download for iOS
            </Link>
          ) : (
            <span className="h-12 rounded-3xl border border-slate-700 px-5 py-3 text-sm text-slate-400">
              iOS · Coming soon
            </span>
          )}
          {MOBILE_LINKS.android ? (
            <Link
              href={MOBILE_LINKS.android}
              className="h-12 rounded-3xl bg-slate-100 px-5 py-3 text-sm font-semibold text-slate-950"
            >
              Download for Android
            </Link>
          ) : (
            <span className="h-12 rounded-3xl border border-slate-700 px-5 py-3 text-sm text-slate-400">
              Android · Coming soon
            </span>
          )}
          <Link
            href="https://github.com/gaurangkhochare/marko-polo-mobile"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center gap-2 px-3 text-sm text-blue-400"
          >
            View on GitHub <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
      <Divider />
      <section aria-labelledby="screens-h">
        <MdHeading level={2} id="screens-h">
          The mobile experience
        </MdHeading>
        <div className="mt-8 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible">
          {SCREENS.map((screen) => (
            <figure
              key={screen.src}
              className="w-65 shrink-0 snap-center md:w-auto"
            >
              <PhoneFrame src={screen.src} lightSrc={screen.lightSrc} alt={screen.alt} />
              <figcaption className="mt-4 text-center text-sm text-slate-300">
                {screen.caption}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
      <Divider />
      <section aria-label="Account sync">
        <div className="grid items-center gap-6 rounded-2xl border border-slate-800 bg-slate-900 p-6 md:grid-cols-[1fr_220px_1fr]">
          <div className="h-36 rounded-xl border border-slate-700 bg-slate-950 p-3">
            <div className="h-full rounded-lg border border-slate-800 p-4">
              <div className="h-3 w-24 rounded bg-slate-700" />
              <div className="mt-5 h-2 w-40 rounded bg-slate-800" />
              <div className="mt-3 h-2 w-32 rounded bg-slate-800" />
            </div>
          </div>
          <div className="relative h-20">
            <div className="absolute left-0 right-0 top-1/2 border-t-2 border-dashed border-slate-700" />
            <span className="absolute top-1/2 hidden h-3 w-3 -translate-y-1/2 rounded-full bg-blue-400 motion-safe:block motion-safe:animate-[mp-travel_2.4s_ease-in-out_infinite]" />
          </div>
          <div className="mx-auto flex h-36 w-20 items-center justify-center rounded-[1.75rem] border-4 border-slate-700 bg-slate-950">
            <Smartphone className="h-7 w-7 text-blue-400" />
          </div>
        </div>
        <p className="mt-5 text-center font-semibold text-slate-100">
          Same account. Same notes.
        </p>
      </section>
      <Divider />
      <section aria-labelledby="native-h">
        <MdHeading level={2} id="native-h">
          Why it feels native
        </MdHeading>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {[
            ["One account", "Sign in and access the same note collection."],
            [
              "Markdown by default",
              "Write and review formatted notes on the go.",
            ],
            ["Mobile navigation", "Keep common note views within reach."],
          ].map(([title, copy]) => (
            <div
              key={title}
              className="rounded-2xl border border-slate-800 bg-slate-900 p-5"
            >
              <h3 className="font-semibold text-slate-100">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-400">{copy}</p>
            </div>
          ))}
        </div>
      </section>
    </MarketingShell>
  );
}

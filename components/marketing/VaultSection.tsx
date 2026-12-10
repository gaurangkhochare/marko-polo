"use client";
import { useState } from "react";
import { Lock, ShieldCheck } from "lucide-react";
import { MdHeading } from "./MdHeading";

type Phase = "idle" | "sending" | "blocked";

function VaultCard({ name, notes }: { name: string; notes: string[] }) {
  return (
    <div className="rounded-2xl border border-slate-800 bg-slate-900 p-5">
      <div className="flex items-center gap-2 text-slate-100">
        <Lock className="h-4 w-4 text-blue-400" />
        <span className="font-semibold">{name}</span>
      </div>
      <ul className="mt-5 space-y-3 text-sm text-slate-300">
        {notes.map((note) => (
          <li
            key={note}
            className="border-b border-slate-800 pb-3 last:border-0"
          >
            {note}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function VaultSection() {
  const [phase, setPhase] = useState<Phase>("idle");
  const run = () => {
    if (phase !== "idle") return;
    setPhase("sending");
    setTimeout(() => setPhase("blocked"), 900);
    setTimeout(() => setPhase("idle"), 4000);
  };
  return (
    <section aria-labelledby="vault-h">
      <MdHeading level={2} id="vault-h">
        Your notes are yours
      </MdHeading>
      <div className="mt-8 grid items-center gap-6 lg:grid-cols-[1fr_220px_1fr]">
        <VaultCard
          name="User A"
          notes={["Operating systems", "Project README", "Chapter one"]}
        />
        <div className="relative flex h-24 flex-col items-center justify-center gap-2 text-center">
          <div className="absolute left-0 right-0 top-1/2 border-t-2 border-dashed border-slate-800" />
          <span
            className={`absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-blue-400 motion-safe:transition-all motion-safe:duration-700 ${phase === "idle" ? "opacity-0" : "opacity-100"} ${phase === "sending" ? "left-[45%]" : ""} ${phase === "blocked" ? "left-[45%] opacity-0" : ""}`}
          />
          <ShieldCheck className="relative h-8 w-8 bg-slate-950 text-blue-400" />
        </div>
        <VaultCard
          name="User B"
          notes={["Travel checklist", "Private journal", "Team launch"]}
        />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={run}
          className="h-11 rounded-3xl border border-slate-800 bg-slate-900 px-5 text-sm text-slate-100 hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          Try to open User B&apos;s note
        </button>
        <p aria-live="polite" className="max-w-2xl text-sm text-slate-300">
          {phase === "blocked" &&
            "404 Not found. To you, another user's note looks exactly like a note that does not exist."}
        </p>
      </div>
      <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ["bcrypt hashing", "Passwords are salted and hashed"],
          ["Signed sessions", "HTTP-only, SameSite JWT cookies"],
          ["Sanitized Markdown", "Scripts and unsafe markup are stripped"],
          ["Ownership checks", "Note queries are scoped to the signed-in user"],
        ].map(([title, copy]) => (
          <div
            key={title}
            className="rounded-xl border border-slate-800 bg-slate-900 p-4"
          >
            <h3 className="font-semibold text-slate-100">{title}</h3>
            <p className="mt-2 text-sm text-slate-400">{copy}</p>
          </div>
        ))}
      </div>
      <a
        href="https://github.com/gaurangkhochare/marko-polo/blob/main/app/api/notes/[id]/route.ts"
        target="_blank"
        rel="noopener noreferrer"
        className="mt-5 inline-block text-sm text-blue-400 hover:underline"
      >
        Inspect the ownership check in the source
      </a>
    </section>
  );
}

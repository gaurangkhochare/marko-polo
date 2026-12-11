"use client";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { MarkdownPreview } from "@/components/MarkdownPreview";
import { SaveStatus, type SaveState } from "./SaveStatus";
import { USE_CASES, DRAFT_KEY } from "@/lib/landing-content";

export function HeroDemo() {
  const router = useRouter();
  const [caseId, setCaseId] = useState<string>(USE_CASES[0].id);
  const [value, setValue] = useState<string>(USE_CASES[0].markdown);
  const [pane, setPane] = useState<"write" | "preview">("write");
  const [state, setState] = useState<SaveState>("saved");
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const queueSave = () => {
    clearTimers();
    setState("unsaved");
    timers.current.push(setTimeout(() => setState("saving"), 700));
    timers.current.push(setTimeout(() => setState("saved"), 1300));
  };

  const pick = (id: string) => {
    const uc = USE_CASES.find((u) => u.id === id)!;
    clearTimers();
    setCaseId(id);
    setValue(uc.markdown);
    setState("saved");
  };

  const keepDraft = () => {
    const h1 = value.split("\n").find((l) => l.startsWith("# "));
    const title =
      (h1 ? h1.slice(2) : "My first note").trim().slice(0, 200) ||
      "My first note";
    sessionStorage.setItem(
      DRAFT_KEY,
      JSON.stringify({ title, content: value }),
    );
    router.push("/register");
  };

  return (
    <section aria-label="Try Marko Polo">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <div className="flex gap-1 rounded-4xl border border-slate-800 bg-slate-900 p-1">
          {USE_CASES.map((u) => (
            <button
              key={u.id}
              type="button"
              aria-pressed={caseId === u.id}
              onClick={() => pick(u.id)}
              className={`h-10 rounded-4xl p-2 text-sm font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${caseId === u.id ? "bg-blue-600 text-white" : "text-slate-300 hover:bg-slate-800"}`}
            >
              {u.label}
            </button>
          ))}
        </div>
        <SaveStatus state={state} />
      </div>
      <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900">
        <div className="flex border-b border-slate-800 lg:hidden">
          {(["write", "preview"] as const).map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={pane === p}
              onClick={() => setPane(p)}
              className={`h-11 flex-1 text-sm capitalize ${pane === p ? "bg-slate-800 text-slate-100" : "text-slate-400"}`}
            >
              {p}
            </button>
          ))}
        </div>
        <div className="grid lg:grid-cols-2">
          <textarea
            aria-label="Markdown editor"
            value={value}
            maxLength={5000}
            spellCheck={false}
            onChange={(e) => {
              setValue(e.target.value);
              queueSave();
            }}
            onKeyDown={(e) => {
              if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
                e.preventDefault();
                clearTimers();
                setState("saved");
              }
            }}
            className={`min-h-90 resize-none bg-transparent p-5 font-mono text-sm leading-relaxed text-slate-200 focus:outline-none lg:border-r lg:border-slate-800 ${pane === "write" ? "block" : "hidden"} lg:block`}
          />
          <div
            className={`min-h-90 overflow-auto p-5 ${pane === "preview" ? "block" : "hidden"} lg:block`}
          >
            <MarkdownPreview content={value} />
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-3">
        <button
          type="button"
          onClick={keepDraft}
          className="h-12 rounded-3xl bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700"
        >
          Try it, then keep it
        </button>
        <span className="text-sm text-slate-400">
          Nothing leaves your browser until you sign up.
        </span>
      </div>
    </section>
  );
}

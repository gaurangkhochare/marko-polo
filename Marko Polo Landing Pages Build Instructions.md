# Marko Polo Landing Pages: Build Instructions

*Written against the current `main` branch of github.com/gaurangkhochare/marko-polo (Next.js 16.5, React 19, Tailwind v4, lucide-react, Geist fonts). Every file path and behavior below was checked in the repo.*

## 1. What you are building

Two public pages in the existing Next.js app, in the app's own dark slate and blue look.

| Idea | Where it lives | Main file |
| --- | --- | --- |
| 1. Live editor as the hero | `/` hero | `components/marketing/HeroDemo.tsx` |
| 8. Use-case switcher (Students, Developers, Writers) | `/` hero, drives idea 1's content | same component plus `lib/landing-content.ts` |
| 7. The page is a note | `/` and `/mobile` shell, headings, dividers, final call to action | `components/marketing/*` |
| 5. Your notes are yours (vaults) | `/` trust section | `components/marketing/VaultSection.tsx` |
| 10. Built in the open | footer on both pages, plus a manifest section on `/` | `MarketingFooter.tsx`, `Manifest.tsx` |
| 9. Mobile moment | its own page, `/mobile`, with a small link from `/` | `app/mobile/page.tsx` |

The Expo app does not appear on `/` except as one link in the nav and one teaser strip pointing to `/mobile`.

## 2. Things in the repo that shape the build

Read these first. Each one would otherwise cost you an hour.

1. **`app/page.tsx` redirects logged-out visitors to `/login`.** The landing page has to replace that redirect: logged-in users still get `NotesWorkspace`, logged-out visitors get the landing page.
2. **The root layout body has `overflow-hidden h-full`.** A normal long page will not scroll. The marketing shell must be its own scroll container (`h-dvh overflow-y-auto`).
3. **Dark mode is class-based.** `globals.css` defines `@custom-variant dark (&:where(.dark, .dark *))`. Wrapping the marketing pages in an element with the class `dark` forces the dark theme, whatever the visitor's saved theme (`marko_theme` in localStorage) says.
4. **There is no middleware or proxy file**, so a new `/mobile` route is public by default. Nothing to configure.
5. **Reuse `components/MarkdownPreview.tsx` for the hero preview.** It already runs `react-markdown`, `remark-gfm`, `rehype-sanitize` (with the schema in `lib/markdown.ts`) and `rehype-highlight`, so the demo renders exactly like the product. Do not use Monaco on the landing page: it is a heavy, DOM-only component and the hero should load fast. A plain `textarea` is enough.
6. **`POST /api/notes` takes `title` (1 to 200 characters), `content` (up to 100,000) and `tags` (up to 20, each 1 to 30 characters).** The "Try it, then keep it" feature uses this.
7. **A note belonging to another user returns 404, not 403.** The route queries by `_id` and the session's `userId`, so someone else's note is indistinguishable from a note that does not exist. The vault section should say exactly that.
8. **Fonts:** `layout.tsx` loads Geist and Geist Mono into CSS variables, but `globals.css` has no `@theme` mapping, so Tailwind's `font-mono` currently resolves to the system monospace stack. Add this once to `globals.css` so the landing page (and the preview) use Geist Mono:

```css
@theme inline {
  --font-sans: var(--font-geist-sans);
  --font-mono: var(--font-geist-mono);
}
```

9. **The Saved check in the app is emerald, not blue** (`NoteEditor.tsx`). Use emerald for the Saved state so the demo matches the product.
10. **The build uses `next build --webpack`.** Run exactly that before you ship.

## 3. Design tokens (taken from the app's own classes)

Use these Tailwind classes so the landing page is visually continuous with the app.

| Role | Class |
| --- | --- |
| Page background | `bg-slate-950` |
| Surface (cards, editor frame) | `bg-slate-900` |
| Raised surface, chips, active segment | `bg-slate-800` |
| Borders | `border-slate-800` |
| Primary text | `text-slate-100` |
| Secondary text | `text-slate-300` |
| Muted text that carries meaning | `text-slate-400` |
| Decorative only (`##`, `---`) | `text-slate-500` |
| Primary button | `bg-blue-600 hover:bg-blue-700 text-white` |
| Links and active accents | `text-blue-400` |
| Saved | `text-emerald-400` |
| Error | `text-red-400` |
| Focus | `focus-visible:ring-2 focus-visible:ring-blue-500` |

Headings follow the preview's own style: `font-semibold tracking-tight`. Icons come from `lucide-react` (the login page already uses `BookOpen`, `Lock`, `ArrowRight`). Newer lucide versions removed brand icons, so draw the GitHub mark as a small inline SVG instead of importing one.

Code inside markdown is highlighted by the `.dark .hljs-*` rules already in `globals.css`, so code blocks in the demo need no extra CSS.

## 4. File plan

```
app/
├── page.tsx                      # edit: session ? workspace : <Landing />
└── mobile/page.tsx               # new: the Expo app page
components/marketing/
├── MarketingShell.tsx            # dark wrapper + scroll container + nav + footer
├── MarketingNav.tsx
├── MarketingFooter.tsx           # idea 10
├── Landing.tsx                   # composes the sections of /
├── MdHeading.tsx                 # idea 7
├── Divider.tsx                   # idea 7
├── SaveStatus.tsx                # idea 7 and idea 1
├── HeroDemo.tsx                  # ideas 1 and 8
├── VaultSection.tsx              # idea 5
├── Manifest.tsx                  # idea 10
├── CheckboxCta.tsx               # idea 7
└── PhoneFrame.tsx                # idea 9
lib/landing-content.ts            # demo markdown for each use case, draft key
public/mobile/                    # list.png, editor.png, preview.png
```

Edit `app/page.tsx`:

```tsx
import { getSession } from '@/lib/auth';
import { NotesWorkspace } from '@/components/NotesWorkspace';
import { Landing } from '@/components/marketing/Landing';

export default async function HomePage() {
  const session = await getSession();
  if (session) return <NotesWorkspace initialUser={session} />;
  return <Landing />;
}
```

The existing login and register pages already send people to `/` after success, so nothing else about the flow changes.

`MarketingShell.tsx` solves points 2 and 3 from section 2:

```tsx
import { MarketingNav } from './MarketingNav';
import { MarketingFooter } from './MarketingFooter';

export function MarketingShell({ children }: { children: React.ReactNode }) {
  return (
    <div className='dark h-dvh overflow-y-auto scroll-smooth bg-slate-950 text-slate-100'>
      <MarketingNav />
      <main className='mx-auto w-full max-w-6xl px-6'>{children}</main>
      <MarketingFooter />
    </div>
  );
}
```

Both `Landing` and `app/mobile/page.tsx` wrap their content in `MarketingShell`. Give each page its own `export const metadata` (title, description, Open Graph image).

## 5. Idea 7: the page is a note

The rule: the whole page reads as one note inside Marko Polo.

- The H1 is the note title. Under it sit tag chips such as `#welcome` and `#markdown`.
- The nav carries a `SaveStatus` pill that shows Saved, so the page already looks like the app.
- Every section heading starts with a muted Markdown prefix (`##`).
- Sections are separated by a literal `---` line.
- The closing call to action is a task-list item: `- [ ] Create your first note`.

The prefixes are decoration, so hide them from screen readers.

```tsx
// MdHeading.tsx
export function MdHeading({ level = 2, id, children }: { level?: 1 | 2; id?: string; children: React.ReactNode }) {
  const Tag = level === 1 ? 'h1' : 'h2';
  return (
    <Tag id={id} className='text-3xl font-semibold tracking-tight text-slate-100 md:text-4xl'>
      <span aria-hidden='true' className='mr-2 font-mono text-slate-500'>{'#'.repeat(level)}</span>
      {children}
    </Tag>
  );
}

// Divider.tsx
export function Divider() {
  return <div aria-hidden='true' className='my-16 select-none font-mono text-sm text-slate-500'>---</div>;
}
```

The save pill mirrors the four states in `NoteEditor.tsx`:

```tsx
'use client';
import { Check, AlertCircle } from 'lucide-react';

export type SaveState = 'saved' | 'saving' | 'unsaved' | 'error';
const LABEL: Record<SaveState, string> = {
  saved: 'Saved', saving: 'Saving...', unsaved: 'Unsaved changes', error: 'Error',
};

export function SaveStatus({ state }: { state: SaveState }) {
  return (
    <span role='status' className='inline-flex items-center gap-1.5 rounded-full border border-slate-800 bg-slate-900 px-3 py-1 text-xs text-slate-300'>
      {state === 'saved' && <Check className='h-3.5 w-3.5 text-emerald-400' />}
      {state === 'saving' && <span className='h-3.5 w-3.5 animate-spin rounded-full border-2 border-current border-t-transparent' />}
      {state === 'error' && <AlertCircle className='h-3.5 w-3.5 text-red-400' />}
      {LABEL[state]}
    </span>
  );
}
```

The final call to action is a real link that looks like a checkbox and ticks itself on hover or keyboard focus. No JavaScript is needed:

```tsx
// CheckboxCta.tsx
import Link from 'next/link';
import { Check } from 'lucide-react';

export function CheckboxCta() {
  return (
    <Link href='/register' className='group inline-flex items-center gap-4 rounded-xl p-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500'>
      <span className='flex h-9 w-9 items-center justify-center rounded-lg border-2 border-blue-400 text-transparent transition group-hover:bg-blue-600 group-hover:text-white group-focus-visible:bg-blue-600 group-focus-visible:text-white'>
        <Check className='h-5 w-5' />
      </span>
      <span className='text-3xl font-semibold tracking-tight md:text-5xl'>Create your first note</span>
    </Link>
  );
}
```

Place one `SaveStatus` in the nav and keep it on `saved`. It is a visual echo of the app, not a live control.

## 6. Ideas 1 and 8: the live hero editor with a use-case switcher

### 6.1 Content (`lib/landing-content.ts`)

Each use case has a title, tags and starting Markdown. Keep each under about 600 characters so the hero stays compact, and make sure each one shows something different: a checklist and table for students, a code block for developers, headings and a quote for writers.

````ts
export const DRAFT_KEY = 'marko_demo_draft';

export const USE_CASES = [
  {
    id: 'students',
    label: 'Students',
    markdown: [
      '# Operating Systems: Unit 3',
      '',
      'Revise before Friday.',
      '',
      '- [x] Scheduling algorithms',
      '- [ ] Deadlocks',
      '- [ ] Memory management',
      '',
      '| Algorithm | Preemptive |',
      '|---|---|',
      '| FCFS | No |',
      '| Round Robin | Yes |',
    ].join('\n'),
  },
  {
    id: 'developers',
    label: 'Developers',
    markdown: [
      '# Project README',
      '',
      'Run it locally:',
      '',
      '```bash',
      'npm install',
      'npm run dev',
      '```',
      '',
      '- [x] Auth',
      '- [ ] Deploy',
    ].join('\n'),
  },
  {
    id: 'writers',
    label: 'Writers',
    markdown: [
      '# Chapter One',
      '',
      '> Every draft begins as a messy first idea.',
      '',
      '## Notes',
      '',
      'Open with the *harbor* scene. Keep sentences short.',
    ].join('\n'),
  },
] as const;
````

In the file itself, the join separator is a real newline escape (backslash n). If you copy from this doc and see two backslashes, use one.

### 6.2 The component (`HeroDemo.tsx`)

Behavior to build:

- A segmented control (real buttons with `aria-pressed`) swaps the content. Switching replaces the text and resets the save pill to Saved.
- On screens below `lg`, show a Write or Preview toggle. From `lg` up, show both panes side by side.
- Typing sets the pill to Unsaved changes, then Saving, then Saved, using the same timings as a debounced autosave. This is a simulation only: nothing is sent to the server.
- Ctrl+S or Cmd+S inside the textarea jumps straight to Saved, like the app.
- `maxLength={5000}` on the textarea keeps abuse and layout breakage down.
- The preview is `MarkdownPreview` itself.

```tsx
'use client';
import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { MarkdownPreview } from '@/components/MarkdownPreview';
import { SaveStatus, type SaveState } from './SaveStatus';
import { USE_CASES, DRAFT_KEY } from '@/lib/landing-content';

export function HeroDemo() {
  const router = useRouter();
  const [caseId, setCaseId] = useState<string>(USE_CASES[0].id);
  const [value, setValue] = useState<string>(USE_CASES[0].markdown);
  const [pane, setPane] = useState<'write' | 'preview'>('write');
  const [state, setState] = useState<SaveState>('saved');
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };
  useEffect(() => clearTimers, []);

  const queueSave = () => {
    clearTimers();
    setState('unsaved');
    timers.current.push(setTimeout(() => setState('saving'), 700));
    timers.current.push(setTimeout(() => setState('saved'), 1300));
  };

  const pick = (id: string) => {
    const uc = USE_CASES.find((u) => u.id === id)!;
    clearTimers();
    setCaseId(id); setValue(uc.markdown); setState('saved');
  };

  const keepDraft = () => {
    const h1 = value.split('\n').find((l) => l.startsWith('# '));
    const title = (h1 ? h1.slice(2) : 'My first note').trim().slice(0, 200) || 'My first note';
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ title, content: value }));
    router.push('/register');
  };

  return (
    <section aria-label='Try Marko Polo'>
      <div className='mb-3 flex flex-wrap items-center justify-between gap-3'>
        <div className='flex gap-1 rounded-xl border border-slate-800 bg-slate-900 p-1'>
          {USE_CASES.map((u) => (
            <button key={u.id} type='button' aria-pressed={caseId === u.id} onClick={() => pick(u.id)}
              className={`h-10 rounded-lg px-4 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${caseId === u.id ? 'bg-blue-600 text-white' : 'text-slate-300 hover:bg-slate-800'}`}>
              {u.label}
            </button>
          ))}
        </div>
        <SaveStatus state={state} />
      </div>

      <div className='overflow-hidden rounded-2xl border border-slate-800 bg-slate-900'>
        <div className='flex border-b border-slate-800 lg:hidden'>
          {(['write', 'preview'] as const).map((p) => (
            <button key={p} type='button' aria-pressed={pane === p} onClick={() => setPane(p)}
              className={`h-11 flex-1 text-sm capitalize ${pane === p ? 'bg-slate-800 text-slate-100' : 'text-slate-400'}`}>{p}</button>
          ))}
        </div>
        <div className='grid lg:grid-cols-2'>
          <textarea aria-label='Markdown editor' value={value} maxLength={5000} spellCheck={false}
            onChange={(e) => { setValue(e.target.value); queueSave(); }}
            onKeyDown={(e) => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); clearTimers(); setState('saved'); } }}
            className={`min-h-90 resize-none bg-transparent p-5 font-mono text-sm leading-relaxed text-slate-200 focus:outline-none lg:border-r lg:border-slate-800 ${pane === 'write' ? 'block' : 'hidden'} lg:block`} />
          <div className={`min-h-90 overflow-auto p-5 ${pane === 'preview' ? 'block' : 'hidden'} lg:block`}>
            <MarkdownPreview content={value} />
          </div>
        </div>
      </div>

      <div className='mt-4 flex flex-wrap items-center gap-3'>
        <button type='button' onClick={keepDraft} className='h-12 rounded-xl bg-blue-600 px-6 font-semibold text-white hover:bg-blue-700'>Try it, then keep it</button>
        <span className='text-sm text-slate-400'>Nothing leaves your browser until you sign up.</span>
      </div>
    </section>
  );
}
```

### 6.3 "Try it, then keep it": turning the draft into a real note

The button above stores the draft in `sessionStorage` and sends the visitor to `/register`. After they register and land on `/`, `NotesWorkspace` must claim the draft. Add a one-time effect near the existing data-loading effects in `components/NotesWorkspace.tsx`:

```ts
async function claimDemoDraft() {
  const raw = sessionStorage.getItem('marko_demo_draft');
  if (!raw) return null;
  sessionStorage.removeItem('marko_demo_draft'); // remove first: avoids duplicates if the effect runs twice
  try {
    const draft = JSON.parse(raw);
    const res = await fetch('/api/notes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: draft.title, content: draft.content, tags: ['welcome'] }),
    });
    const data = await res.json();
    return data.success ? data.note : null;
  } catch {
    return null;
  }
}
```

When it returns a note, prepend it to the notes state (the same way `handleCreateNote` does with `setNotes((prev) => [data.note, ...prev])`) and select it. Use the exported `DRAFT_KEY` constant instead of the string if you prefer. This works for new registrations and for returning users who sign in, because both end on `/`.

## 7. Idea 5: "Your notes are yours" (the vaults)

### 7.1 Layout

Three columns from `lg` up, stacked on small screens: vault for User A, a connector, vault for User B. Each vault is a `bg-slate-900` card with a `Lock` icon, a name, and three sample note titles. Under the vaults, four small proof cards.

### 7.2 Interaction

A button reads **Try to open User B's note** (shown as User A). On click:

1. A small token slides along the connector toward User B (`motion-safe:` only).
2. It stops at a shield in the middle.
3. A pill appears: **404 Not found**, with the line: *To you, another user's note looks exactly like a note that does not exist.*
4. After about three seconds the state resets so it can be tried again.

This wording is accurate to the code: `app/api/notes/[id]/route.ts` filters every query by the session's `userId` and returns 404 when nothing matches. Do not write 403 or Unauthorized in the demo.

```tsx
'use client';
import { useState } from 'react';
import { Lock, ShieldCheck } from 'lucide-react';

type Phase = 'idle' | 'sending' | 'blocked';

export function VaultSection() {
  const [phase, setPhase] = useState<Phase>('idle');
  const run = () => {
    if (phase !== 'idle') return;
    setPhase('sending');
    setTimeout(() => setPhase('blocked'), 900);
    setTimeout(() => setPhase('idle'), 4000);
  };
  return (
    <section aria-labelledby='vault-h'>
      {/* MdHeading id='vault-h' : Your notes are yours */}
      <div className='mt-8 grid items-center gap-6 lg:grid-cols-[1fr_220px_1fr]'>
        {/* VaultCard name='User A' notes=[...] */}
        <div className='relative flex h-24 flex-col items-center justify-center gap-2 text-center'>
          <div className='absolute left-0 right-0 top-1/2 border-t-2 border-dashed border-slate-800' />
          <span className={`absolute left-0 top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-blue-400 motion-safe:transition-all motion-safe:duration-700 ${phase === 'idle' ? 'opacity-0' : 'opacity-100'} ${phase === 'sending' ? 'left-[45%]' : ''} ${phase === 'blocked' ? 'left-[45%] opacity-0' : ''}`} />
          <ShieldCheck className='relative h-8 w-8 bg-slate-950 text-blue-400' />
        </div>
        {/* VaultCard name='User B' notes=[...] */}
      </div>
      <div className='mt-6 flex flex-wrap items-center gap-4'>
        <button type='button' onClick={run} className='h-11 rounded-xl border border-slate-800 bg-slate-900 px-5 text-sm hover:bg-slate-800'>Try to open User B's note</button>
        <p aria-live='polite' className='text-sm text-slate-300'>
          {phase === 'blocked' && '404 Not found. To you, another user's note looks exactly like a note that does not exist.'}
        </p>
      </div>
    </section>
  );
}
```

Treat the markup above as the skeleton: finish the two vault cards, and tune the token's travel distance to your final layout.

### 7.3 The proof cards (only claim what the code does)

| Card | Claim | Where it is true |
| --- | --- | --- |
| bcrypt hashing | Passwords are salted and hashed | `bcryptjs`, README |
| Signed sessions | HTTP-only, SameSite JWT cookie, Secure in production | `jose`, `lib/auth.ts` (the cookie sets `secure` when `NODE_ENV` is production) |
| Sanitized Markdown | Scripts, iframes and inline handlers are stripped, links limited to http, https and mailto | `lib/markdown.ts` |
| Ownership checks | Every note query is scoped to the signed-in user | `app/api/notes/[id]/route.ts` |

End the section with a link to the source file on GitHub, such as `lib/markdown.ts` or the notes route. It ties directly into idea 10. Avoid words like "unhackable" or compliance badges you do not hold.

## 8. Idea 10: built in the open

There are three pieces.

**Footer (both pages).** One line of stack, a link to the repo, and a star count when available. Because the GitHub mark is not in lucide, use a small inline SVG.

**Manifest section (`/` only).** A small table titled like a ship's manifest, listing the stack with real versions read from `package.json` at build time, so it never goes stale:

```tsx
// Manifest.tsx (server component)
import pkg from '@/package.json';

const ROWS = [
  ['Framework', 'next'], ['UI', 'react'], ['Database', 'mongoose'],
  ['Validation', 'zod'], ['Auth tokens', 'jose'], ['Markdown', 'react-markdown'],
] as const;

export function Manifest() {
  const deps = pkg.dependencies as Record<string, string>;
  return (
    <table className='w-full max-w-xl text-left text-sm'>
      <tbody>
        {ROWS.map(([label, name]) => (
          <tr key={name} className='border-b border-slate-800'>
            <td className='py-3 text-slate-400'>{label}</td>
            <td className='py-3 font-mono text-slate-100'>{name}</td>
            <td className='py-3 font-mono text-slate-400'>{deps[name]?.replace('^', '')}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

If the import errors, confirm `resolveJsonModule` is enabled in `tsconfig.json` (it is the default in Next.js projects).

**Star counter.** Fetch it on the server and cache it, and show nothing if the request fails:

```tsx
async function getStars(): Promise<number | null> {
  try {
    const res = await fetch('https://api.github.com/repos/gaurangkhochare/marko-polo', { next: { revalidate: 3600 } });
    if (!res.ok) return null;
    const json = await res.json();
    return typeof json.stargazers_count === 'number' ? json.stargazers_count : null;
  } catch {
    return null;
  }
}
```

The hourly cache keeps you far below GitHub's unauthenticated rate limit.

## 9. Idea 9: the mobile page (`/mobile`)

This page is separate from `/`. It sells one thing: the same notes, on your phone.

### 9.1 Sections, top to bottom

1. **Hero.** H1 as a note title: *Start on desktop. Continue on your phone.* Use the `MdHeading` and tag-chip pattern from section 5. Add the download buttons (9.4).
2. **Screens.** Three phone frames with your real screenshots: notes list, editor, preview. Each has a one-line caption.
3. **Sync strip.** A desktop window and a phone connected by a dashed line with a pulse traveling along it, labeled *Same account. Same notes.*
4. **Why it feels native.** Three short points. Only list features that are in the shipped app, and check each one against your Expo build before you publish.
5. **Footer** from idea 10, which links to the repo.

### 9.2 Adding your screenshots

Export them at the device's native size (for example 1170 by 2532 for a recent iPhone), as PNG or high-quality WebP, with no device frame baked in. Save them as `public/mobile/list.png`, `editor.png` and `preview.png`. Render them with `next/image` so Next.js resizes and lazy-loads them. Mark only the first as `priority`.

```tsx
// PhoneFrame.tsx
import Image from 'next/image';

export function PhoneFrame({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className='mx-auto w-65 shrink-0 rounded-[2.5rem] border-8 border-slate-800 bg-slate-900 p-1 shadow-2xl shadow-blue-950/40'>
      <Image src={src} alt={alt} width={1170} height={2532} priority={priority}
        sizes='260px' className='h-auto w-full rounded-4xl' />
    </div>
  );
}
```

Do not draw a fake status bar or notch: real screenshots already contain the real one. Write alt text that describes the screen, for example *The notes list with search, tag filters and bottom tabs for All, Pinned and Archived*.

Lay the three frames out as a horizontal snap scroller on phones and a three-column grid on desktop, with no JavaScript:

```tsx
<div className='flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4 md:grid md:grid-cols-3 md:overflow-visible'>
  {SCREENS.map((s, i) => (
    <figure key={s.src} className='snap-center'>
      <PhoneFrame src={s.src} alt={s.alt} priority={i === 0} />
      <figcaption className='mt-4 text-center text-sm text-slate-300'>{s.caption}</figcaption>
    </figure>
  ))}
</div>
```

### 9.3 The sync pulse

Add one keyframe to `globals.css` and use it only under `motion-safe:`:

```css
@keyframes mp-travel {
  0% { left: 0; opacity: 0; }
  15% { opacity: 1; }
  85% { opacity: 1; }
  100% { left: calc(100% - 12px); opacity: 0; }
}
```

Then place a 12px blue dot on a dashed line between a rounded desktop-window outline and a small phone outline, with `className='absolute top-1/2 h-3 w-3 -translate-y-1/2 rounded-full bg-blue-400 motion-safe:animate-[mp-travel_2.4s_ease-in-out_infinite]'`. Without motion, the dot simply does not render, which is fine.

### 9.4 Download buttons

Use a small config so you can flip a button on the day each store listing goes live:

```ts
export const MOBILE_LINKS = {
  ios: null as string | null,      // App Store or TestFlight URL
  android: null as string | null,  // Google Play or APK URL
};
```

If a link is `null`, show a disabled-looking button reading *Coming soon* plus a link to the GitHub repo. Use the official App Store and Google Play badge artwork and follow Apple's and Google's badge guidelines. Do not recreate the logos by hand.

### 9.5 Link it from `/`

Add a **Mobile** link to `MarketingNav` and one thin teaser strip above the footer on `/`: *Marko Polo is also on iOS and Android.* with an arrow link to `/mobile`. That is all of the Expo app that appears on the main page.

## 10. Page order for `/`

1. Nav (logo, links, Saved pill, Get started)
2. Hero: tag chips, H1, subtext, `HeroDemo` (ideas 1 and 8)
3. `---`
4. `## Never press save again` (the four save states plus the three short feature cards)
5. `---`
6. `## Your notes are yours` (`VaultSection`, idea 5)
7. `---`
8. `## Built in the open` (`Manifest` and the star counter, idea 10)
9. `---`
10. `CheckboxCta` (idea 7)
11. Mobile teaser strip, then the footer

Suggested copy: H1 *Notes that render as you write.* Subtext *A multi-user Markdown workspace with live preview, autosave, tags and search. Type on the left, watch it appear on the right.*

## 11. Quality checklist

**Responsive.** Check 375, 768 and 1280 pixel widths. The hero stacks under `lg`, the vaults stack, the screenshots become a snap scroller, and tables or code scroll inside their own box instead of widening the page.

**Accessibility.**

- Real `<button>` and `<a>` elements everywhere, each with a visible focus ring.
- Decorative `##` and `---` have `aria-hidden='true'`.
- Use `text-slate-400` or lighter for any text that carries meaning. Reserve `text-slate-500` for decoration.
- Wrap every animation in `motion-safe:`.
- The vault result sits in an `aria-live='polite'` region.
- Each screenshot has descriptive alt text.

**Performance.** Keep only the first screenshot `priority`. The hero client bundle includes `react-markdown` and highlight.js, which the app already ships, so the main cost is one extra route. Check the Lighthouse score once before shipping.

**Privacy and safety.** The demo sends nothing to the server. The draft lives in `sessionStorage` and is removed the moment it is claimed. The preview goes through the same sanitizer as the real app, so pasted HTML or script is stripped.

**Verification.** Run `npm run lint`, `npm run build` and `npm test`. Then test by hand: logged out shows the landing page; logged in still shows the workspace at `/`; registering after typing in the hero creates a note with your text and the tag `welcome`; `/mobile` loads while logged out.

## 12. Build order

1. Add the `@theme` fonts and the `mp-travel` keyframe to `globals.css`.
2. Build `MarketingShell`, `MarketingNav` and `MarketingFooter`; point `app/page.tsx` at a stub `Landing`.
3. Build `MdHeading`, `Divider`, `SaveStatus` and `CheckboxCta`.
4. Build `HeroDemo` and `landing-content.ts`; test typing, switching and Ctrl+S.
5. Add draft claiming to `NotesWorkspace` and test the full register flow.
6. Build `VaultSection` and the proof cards.
7. Build `Manifest` and the star counter.
8. Add the screenshots to `public/mobile/`, then build `/mobile`.
9. Add the nav link and teaser strip on `/`.
10. Run the checklist in section 11.

## Notes on accuracy

The repo findings above come from reading the files on `main` today. The vault, manifest and `/mobile` code blocks are starting points to adapt, not tested drop-ins, so run them through lint and a build as you go. I have not seen your Expo screenshots or confirmed what the shipped mobile app does, so keep the mobile claims limited to what you can verify in the build.

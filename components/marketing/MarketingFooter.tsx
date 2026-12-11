import Link from "next/link";

async function getStars(): Promise<number | null> {
  try {
    const res = await fetch(
      "https://api.github.com/repos/gaurangkhochare/marko-polo",
      { next: { revalidate: 3600 } },
    );
    if (!res.ok) return null;
    const json = await res.json();
    return typeof json.stargazers_count === "number"
      ? json.stargazers_count
      : null;
  } catch {
    return null;
  }
}

export async function MarketingFooter() {
  const stars = await getStars();
  return (
    <footer className="mt-20 border-t border-slate-800">
      <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-slate-400 sm:flex-row sm:items-center sm:justify-between">
        <span>Next.js · React · MongoDB · Markdown</span>
        <Link
          href="https://github.com/gaurangkhochare/marko-polo"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-slate-300 hover:text-blue-400"
        >
          Github{stars === null ? "" : ` · ${stars} stars`}
        </Link>
      </div>
    </footer>
  );
}


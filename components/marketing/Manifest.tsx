import pkg from "@/package.json";

const ROWS = [
  ["Framework", "next"],
  ["UI", "react"],
  ["Database", "mongoose"],
  ["Validation", "zod"],
  ["Auth tokens", "jose"],
  ["Markdown", "react-markdown"],
] as const;

export function Manifest() {
  const deps = pkg.dependencies as Record<string, string>;
  return (
    <table className="w-full max-w-xl text-left text-sm">
      <tbody>
        {ROWS.map(([label, name]) => (
          <tr key={name} className="border-b border-slate-800">
            <td className="py-3 text-slate-400">{label}</td>
            <td className="py-3 font-mono text-slate-100">{name}</td>
            <td className="py-3 font-mono text-slate-400">
              {deps[name]?.replace(/^[^0-9]*/, "")}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

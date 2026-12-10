import React from "react";

export function MdHeading({
  level = 2,
  id,
  children,
}: {
  level?: 1 | 2;
  id?: string;
  children: React.ReactNode;
}) {
  const Tag = level === 1 ? "h1" : "h2";
  return (
    <Tag
      id={id}
      className="text-3xl font-semibold tracking-tight text-slate-100 md:text-4xl"
    >
      {/* <span aria-hidden="true" className="mr-2 font-mono text-slate-500">
        {"#".repeat(level)}
      </span> */}
      {children}
    </Tag>
  );
}

import React from "react";

interface CardProps {
  title: string;
  description: string;
  badge?: string;
}

export function Card({ title, description, badge }: CardProps) {
  return (
    <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      {badge && <span className="mb-2 inline-block text-xs font-semibold text-blue-600">{badge}</span>}
      <h3 className="text-lg font-bold text-slate-900">{title}</h3>
      <p className="mt-2 text-sm text-slate-600">{description}</p>
    </article>
  );
}
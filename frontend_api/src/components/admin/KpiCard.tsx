import { ArrowTrendingUpIcon } from "@heroicons/react/24/outline";
import type { ComponentType } from "react";

interface KpiCardProps {
  label: string;
  value: string;
  sub: string;
  change: string;
  // Same icon components used in the menu/kpi data — typed as a component that accepts className
  icon: ComponentType<{ className?: string }>;
  accent: string; // tailwind gradient classes, e.g. "from-primary-500 to-primary-600"
}

export function KpiCard({ label, value, sub, change, icon: Icon, accent }: KpiCardProps) {
  return (
    <article className="relative overflow-hidden rounded-xl border border-border-light bg-bg-primary p-4 text-text-primary shadow-sm sm:p-5 hover:shadow-lg transition-shadow">
      {/* Subtle gradient tint behind the content, unique per card via `accent` */}
      <div
        className={`pointer-events-none absolute inset-0 bg-linear-to-br ${accent} opacity-5`}
        aria-hidden
      />
      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-semibold text-text-tertiary sm:text-sm truncate">
            {label}
          </p>
          <p className="mt-1.5 text-xl font-bold tracking-tight tabular-nums text-text-primary sm:text-2xl md:text-3xl">
            {value}
          </p>
          <p className="mt-0.5 text-xs text-text-secondary truncate">{sub}</p>
          <p className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-success-600">
            <ArrowTrendingUpIcon className="size-3.5 shrink-0" aria-hidden />
            <span className="truncate">{change} vs yesterday</span>
          </p>
        </div>
        <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-primary-500 to-primary-600 text-bg-primary shadow-md sm:size-12">
          <Icon className="size-5 sm:size-6" aria-hidden />
        </span>
      </div>
    </article>
  );
}
interface TopMoverItemProps {
  rank: number;
  name: string;
  units: number;
  rev: string;
}

export function TopMoverItem({ rank, name, units, rev }: TopMoverItemProps) {
  return (
    <li className="flex items-center justify-between gap-3 text-sm border-b border-border-light pb-2 last:border-b-0">
      <span className="flex min-w-0 items-center gap-2 sm:gap-3">
        <span className="flex size-7 sm:size-8 shrink-0 items-center justify-center rounded-lg bg-linear-to-br from-primary-500 to-primary-600 text-xs font-bold text-bg-primary">
          {rank}
        </span>
        <span className="truncate font-medium text-text-primary text-xs sm:text-sm">{name}</span>
      </span>
      <span className="shrink-0 tabular-nums font-semibold text-success-600 text-xs sm:text-sm">
        {units} · {rev}
      </span>
    </li>
  );
}
interface LowStockItemProps {
  name: string;
  qty: number;
}

export function LowStockItem({ name, qty }: LowStockItemProps) {
  return (
    <li className="flex items-center justify-between gap-2 rounded-lg border border-warning-200 bg-bg-primary px-3 py-2 hover:bg-bg-secondary transition">
      <span className="min-w-0 truncate font-medium text-text-primary text-xs sm:text-sm">
        {name}
      </span>
      <span className="shrink-0 tabular-nums text-warning-700 font-semibold text-xs sm:text-sm">
        {qty} left
      </span>
    </li>
  );
}
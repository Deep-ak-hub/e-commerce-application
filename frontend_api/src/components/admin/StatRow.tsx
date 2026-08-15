interface StatRowProps {
  label: string;
  value: string;
  isTotal?: boolean; // the last row ("Pending capture") gets a top border + highlighted value
}

export function StatRow({ label, value, isTotal }: StatRowProps) {
  return (
    <div
      className={`flex justify-between gap-4 pb-2 ${isTotal ? "border-t border-border-light pt-2" : ""}`}
    >
      <dt className={isTotal ? "font-semibold text-text-primary" : "text-text-secondary font-medium"}>
        {label}
      </dt>
      <dd className={`font-bold tabular-nums ${isTotal ? "text-success-600" : "text-text-primary"}`}>
        {value}
      </dd>
    </div>
  );
}
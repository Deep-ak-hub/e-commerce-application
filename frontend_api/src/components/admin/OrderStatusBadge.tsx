// Keeping the color-mapping logic next to the component that uses it,
// instead of a loose function floating at the top of the page file.
function orderStatusClasses(status: string) {
  switch (status) {
    case "Completed":
      return "bg-success-100 text-success-700 ring-1 ring-success-300";
    case "Processing":
      return "bg-info-100 text-info-700 ring-1 ring-info-300";
    case "Shipped":
      return "bg-accent-100 text-accent-700 ring-1 ring-accent-300";
    case "Refunded":
      return "bg-error-100 text-error-700 ring-1 ring-error-300";
    default:
      return "bg-neutral-100 text-neutral-700 ring-1 ring-neutral-300";
  }
}

interface OrderStatusBadgeProps {
  status: string;
}

export function OrderStatusBadge({ status }: OrderStatusBadgeProps) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${orderStatusClasses(status)}`}
    >
      {status}
    </span>
  );
}
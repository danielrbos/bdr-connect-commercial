import { cn, statusColor } from "@/lib/utils";

export function Badge({
  status,
  children,
  className,
}: {
  status: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold capitalize",
        statusColor(status),
        className
      )}
    >
      {children}
    </span>
  );
}

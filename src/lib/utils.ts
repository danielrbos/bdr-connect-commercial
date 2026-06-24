import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function statusColor(status: string) {
  switch (status) {
    case "healthy":
      return "text-success bg-success/15 border-success/30";
    case "warning":
      return "text-warning bg-warning/15 border-warning/30";
    case "fault":
      return "text-destructive bg-destructive/15 border-destructive/30";
    case "maintenance":
      return "text-accent bg-accent/15 border-accent/30";
    default:
      return "text-muted-foreground bg-muted border-border";
  }
}

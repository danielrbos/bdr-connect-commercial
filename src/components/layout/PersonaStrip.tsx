import { cn } from "@/lib/utils";

const personas = [
  { id: "installer", label: "Installer", href: "#", active: false },
  { id: "commercial", label: "Commercial", href: "/commercial", active: true },
  { id: "homeowner", label: "Homeowner", href: "../homeowner.html", active: false },
];

export function PersonaStrip() {
  return (
    <div className="flex h-9 shrink-0 items-center justify-between border-b border-border bg-[hsl(220,16%,5%)] px-4 text-[11px]">
      <span className="font-semibold uppercase tracking-widest text-muted-foreground">
        BDR Thermea · Connected Services
      </span>
      <div className="flex gap-1">
        {personas.map((p) => (
          <a
            key={p.id}
            href={p.href}
            className={cn(
              "rounded px-3 py-1 font-semibold uppercase tracking-wide transition-colors",
              p.active
                ? "bg-accent text-white"
                : "text-muted-foreground hover:bg-white/5 hover:text-foreground"
            )}
          >
            {p.label}
          </a>
        ))}
      </div>
    </div>
  );
}

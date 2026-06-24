import { useState } from "react";
import { Bot, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function AIAssistant() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-50 flex h-12 w-12 items-center justify-center rounded-full bg-primary shadow-lg shadow-primary/30"
      >
        <Bot className="h-6 w-6 text-white" />
      </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-[320px] overflow-hidden rounded-xl border border-border bg-[#121a28] shadow-2xl">
      <div className="flex items-center justify-between border-b border-border px-4 py-3">
        <div className="flex items-center gap-2">
          <Bot className="h-5 w-5 text-primary" />
          <div>
            <div className="text-sm font-semibold">AI Assistant</div>
            <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
              <span className="h-1.5 w-1.5 rounded-full bg-success" />
              Always on · Working in background
            </div>
          </div>
        </div>
        <button type="button" onClick={() => setOpen(false)} className="text-muted-foreground hover:text-foreground">
          <X className="h-4 w-4" />
        </button>
      </div>
      <div className="p-4">
        <div className="mb-2 text-[10px] font-bold uppercase tracking-wider text-primary">
          Proactive recommendation · 2 / 4
        </div>
        <p className="text-sm leading-relaxed text-muted-foreground">
          Flame failure at Hotel Mercure Centrum (E133). Root cause analysis suggests ignition
          electrode degradation — warranty claim pre-filled with diagnostic logs and service history.
        </p>
        <div className="mt-3 flex items-center gap-3">
          <Button size="sm">Open briefing →</Button>
          <button type="button" className="text-xs text-muted-foreground hover:text-foreground">
            Dismiss
          </button>
        </div>
      </div>
      <div className="border-t border-border px-4 py-3">
        <input
          placeholder="Ask the assistant"
          className="w-full rounded-lg border border-border bg-muted px-3 py-2 text-xs outline-none focus:border-primary"
        />
      </div>
    </div>
  );
}

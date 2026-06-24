import { Link, Outlet, useParams } from "react-router-dom";
import { ArrowLeft, Wrench } from "lucide-react";
import { StepperNav } from "./StepperNav";
import { AIAssistant } from "./AIAssistant";

export function AppLayout() {
  const { siteId } = useParams();
  const isSite = Boolean(siteId);

  return (
    <div className="min-h-screen bg-[#0b111b]">
      <header className="border-b border-border px-6 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link
            to="/commercial"
            className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            {isSite ? (
              <>
                <ArrowLeft className="h-4 w-4" />
                Back to portfolio
              </>
            ) : (
              <>
                <Wrench className="h-4 w-4" />
                Back to Connect Portal
              </>
            )}
          </Link>
          <div className="text-sm font-bold tracking-[0.2em] text-foreground">CONNECT PORTAL</div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-6 py-5">
        {!isSite && <StepperNav />}
        <main className="mt-6">
          <Outlet />
        </main>
      </div>

      <AIAssistant />
    </div>
  );
}

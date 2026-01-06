import { AlertTriangle, Info } from "lucide-react";

export function DiscontinuedBanner() {
  return (
    <div className="glass-card border-l-4 border-amber-500 p-4 mb-6 bg-amber-500/5">
      <div className="flex items-start gap-3">
        <AlertTriangle className="w-5 h-5 text-amber-500 flex-shrink-0 mt-0.5" />
        <div>
          <h3 className="font-bold text-foreground flex items-center gap-2">
            Website Discontinued
          </h3>
          <p className="text-sm text-muted-foreground mt-1">
            As of <span className="text-amber-500 font-semibold">January 10th, 2026</span>, this website has been discontinued. 
            However, we will continue to provide updates to keep the community informed about Unstable SMP content and events.
          </p>
          <div className="flex items-center gap-2 mt-3 text-xs text-muted-foreground">
            <Info className="w-3 h-3" />
            <span>Live stats and creator content will still be updated regularly.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

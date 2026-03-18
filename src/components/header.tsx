import { cn } from "@/lib/utils";
import { Sparkles } from "lucide-react";

interface HeaderProps {
  className?: string;
}

export function Header({ className }: HeaderProps) {
  return (
    <header
      className={cn(
        "w-full px-4 py-3",
        "border-b border-border/50",
        "bg-card/30 backdrop-blur-sm",
        className
      )}
    >
      <div className="flex items-center justify-between w-full">
        {/* Logo / Brand */}
        <div className="flex items-center gap-3">
          {/* Logo icon */}
          <div
            className={cn(
              "flex items-center justify-center",
              "w-8 h-8 rounded-lg",
              "bg-primary/10 border border-primary/20",
              "text-primary"
            )}
          >
            <Sparkles className="w-4 h-4" />
          </div>

          {/* Brand text */}
          <div className="flex flex-col">
            <h1 className="text-base font-semibold text-foreground tracking-tight">
              Rive Preview
            </h1>
            <p className="text-[10px] text-muted-foreground/60 uppercase tracking-widest">
              v0.1 • Foundation
            </p>
          </div>
        </div>

        {/* Center tagline */}
        <div className="hidden md:block">
          <p className="text-xs text-muted-foreground">
            Interactive .riv file inspector for developers
          </p>
        </div>

        {/* Right actions (placeholder for future) */}
        <div className="flex items-center gap-2">
          <span className="text-xs text-muted-foreground/50 font-mono">
            Client-side only
          </span>
        </div>
      </div>
    </header>
  );
}

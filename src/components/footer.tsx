import { Github, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

// Import the pinned version from package.json
// We read this at build time to display in the UI
const RIVE_VERSION = "2.35.3";

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  return (
    <footer
      className={cn(
        "w-full px-4 py-3",
        "border-t border-border/50",
        "bg-card/30 backdrop-blur-sm",
        className
      )}
    >
      <div className="flex items-center justify-between w-full">
        {/* Left: Runtime version */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted-foreground">Runtime</span>
            <code className="px-2 py-0.5 rounded bg-primary/10 text-primary text-xs font-mono font-medium">
              @rive-app/canvas@{RIVE_VERSION}
            </code>
          </div>
        </div>

        {/* Center: Branding */}
        <div className="hidden sm:block">
          <p className="text-xs text-muted-foreground">
            <span className="font-medium text-foreground/80">Rive Preview</span>
            {" "}— Developer Handoff Tool
          </p>
        </div>

        {/* Right: Links */}
        <div className="flex items-center gap-3">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-1.5 px-2 py-1 rounded-md cursor-pointer",
              "text-xs text-muted-foreground",
              "hover:text-foreground hover:bg-secondary/50",
              "transition-colors duration-200"
            )}
          >
            <Github className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">GitHub</span>
          </a>
          <a
            href="https://rive.app/docs"
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              "flex items-center gap-1.5 px-2 py-1 rounded-md cursor-pointer",
              "text-xs text-muted-foreground",
              "hover:text-foreground hover:bg-secondary/50",
              "transition-colors duration-200"
            )}
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Docs</span>
          </a>
        </div>
      </div>
    </footer>
  );
}

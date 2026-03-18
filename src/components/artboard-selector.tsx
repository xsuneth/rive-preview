"use client";

import { Layers, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface ArtboardSelectorProps {
  artboardNames: string[];
  activeArtboard: string;
  onSelect: (name: string) => void;
  className?: string;
}

/**
 * Dropdown selector for switching between artboards
 */
export function ArtboardSelector({
  artboardNames,
  activeArtboard,
  onSelect,
  className,
}: ArtboardSelectorProps) {
  // Don't show selector if only one artboard
  if (artboardNames.length <= 1) {
    return null;
  }

  return (
    <div className={cn("relative", className)}>
      <label className="text-xs text-muted-foreground uppercase tracking-wider mb-1.5 block">
        Artboard
      </label>
      <div className="relative">
        <select
          value={activeArtboard}
          onChange={(e) => onSelect(e.target.value)}
          className={cn(
            "w-full appearance-none",
            "px-3 py-2 pr-8 rounded-lg",
            "bg-secondary/30 hover:bg-secondary/50",
            "border border-border/50",
            "text-sm font-mono text-foreground",
            "transition-colors duration-150",
            "focus:outline-none focus:ring-2 focus:ring-primary/50"
          )}
        >
          {artboardNames.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>
        <div className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none">
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>
    </div>
  );
}

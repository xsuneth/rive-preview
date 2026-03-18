"use client";

import { Film, Play } from "lucide-react";
import { cn } from "@/lib/utils";
import { InspectorSection } from "./inspector-section";

interface AnimationsListProps {
  animationNames: string[];
  activeAnimation: string | null;
  onSelect: (name: string) => void;
  className?: string;
}

/**
 * Lists all animations available in the loaded Rive file
 * Click to play a specific animation
 */
export function AnimationsList({
  animationNames,
  activeAnimation,
  onSelect,
  className,
}: AnimationsListProps) {
  if (animationNames.length === 0) {
    return (
      <InspectorSection
        title="Animations"
        icon={<Film className="h-3.5 w-3.5" />}
        badge={0}
        className={className}
      >
        <p className="text-xs text-muted-foreground/60 italic">
          No animations found
        </p>
      </InspectorSection>
    );
  }

  return (
    <InspectorSection
      title="Animations"
      icon={<Film className="h-3.5 w-3.5" />}
      badge={animationNames.length}
      className={className}
    >
      <ul className="space-y-1">
        {animationNames.map((name) => {
          const isActive = activeAnimation === name;
          return (
            <li key={name}>
              <button
                onClick={() => onSelect(name)}
                className={cn(
                  "w-full px-2 py-1.5 rounded",
                  "text-xs font-mono text-left",
                  "flex items-center gap-2",
                  "transition-colors duration-150",
                  isActive
                    ? "bg-primary/20 text-primary border border-primary/30"
                    : "bg-secondary/30 hover:bg-secondary/50 text-foreground/80"
                )}
              >
                <Play
                  className={cn(
                    "h-3 w-3 flex-shrink-0",
                    isActive ? "text-primary" : "text-muted-foreground/50"
                  )}
                />
                <span className="truncate">{name}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </InspectorSection>
  );
}

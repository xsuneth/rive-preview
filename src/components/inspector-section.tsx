"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface InspectorSectionProps {
  title: string;
  icon?: React.ReactNode;
  defaultOpen?: boolean;
  badge?: number | string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Collapsible inspector section for sidebar panels
 */
export function InspectorSection({
  title,
  icon,
  defaultOpen = true,
  badge,
  children,
  className,
}: InspectorSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);

  return (
    <div className={cn("border-b border-border/30", className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-full px-4 py-2.5",
          "flex items-center gap-2",
          "text-left text-sm font-medium",
          "hover:bg-secondary/30",
          "transition-colors duration-150"
        )}
      >
        <span className="text-muted-foreground">
          {isOpen ? (
            <ChevronDown className="h-3.5 w-3.5" />
          ) : (
            <ChevronRight className="h-3.5 w-3.5" />
          )}
        </span>
        {icon && <span className="text-muted-foreground">{icon}</span>}
        <span className="flex-1 text-foreground/90">{title}</span>
        {badge !== undefined && (
          <span className="px-1.5 py-0.5 rounded text-xs font-mono bg-secondary/50 text-muted-foreground">
            {badge}
          </span>
        )}
      </button>
      {isOpen && (
        <div className="px-4 pb-3 animate-fade-in-up">{children}</div>
      )}
    </div>
  );
}

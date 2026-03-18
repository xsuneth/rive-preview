"use client";

import { Workflow, Zap } from "lucide-react";
import { cn } from "@/lib/utils";
import { InspectorSection } from "./inspector-section";

interface StateMachinesListProps {
  stateMachineNames: string[];
  activeStateMachine: string | null;
  onSelect: (name: string) => void;
  className?: string;
}

/**
 * Lists all state machines available in the loaded Rive file
 * Click to activate a specific state machine
 */
export function StateMachinesList({
  stateMachineNames,
  activeStateMachine,
  onSelect,
  className,
}: StateMachinesListProps) {
  if (stateMachineNames.length === 0) {
    return (
      <InspectorSection
        title="State Machines"
        icon={<Workflow className="h-3.5 w-3.5" />}
        badge={0}
        className={className}
      >
        <p className="text-xs text-muted-foreground/60 italic">
          No state machines found
        </p>
      </InspectorSection>
    );
  }

  return (
    <InspectorSection
      title="State Machines"
      icon={<Workflow className="h-3.5 w-3.5" />}
      badge={stateMachineNames.length}
      className={className}
    >
      <ul className="space-y-1">
        {stateMachineNames.map((name) => {
          const isActive = activeStateMachine === name;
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
                <Zap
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

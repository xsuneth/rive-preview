"use client";

import { useState } from "react";
import { ChevronDown, ChevronRight, Code2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { InspectorSection } from "./inspector-section";

interface DebugTreeProps {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  contents: any;
  className?: string;
}

interface TreeNodeProps {
  label: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  value: any;
  depth?: number;
}

/**
 * Recursive tree node component
 */
function TreeNode({ label, value, depth = 0 }: TreeNodeProps) {
  const [isExpanded, setIsExpanded] = useState(depth < 2);

  const isObject = value !== null && typeof value === "object";
  const isArray = Array.isArray(value);
  const isEmpty = isObject && Object.keys(value).length === 0;

  // Determine the display value for primitives
  const getDisplayValue = () => {
    if (value === null) return "null";
    if (value === undefined) return "undefined";
    if (typeof value === "string") return `"${value}"`;
    if (typeof value === "boolean") return value ? "true" : "false";
    if (typeof value === "number") return String(value);
    return String(value);
  };

  // Get type indicator
  const getTypeIndicator = () => {
    if (isArray) return `[${value.length}]`;
    if (isObject) return `{${Object.keys(value).length}}`;
    return null;
  };

  if (!isObject || isEmpty) {
    return (
      <div
        className="flex items-center gap-1 py-0.5"
        style={{ paddingLeft: depth * 12 }}
      >
        <span className="w-3.5" /> {/* Spacer for alignment */}
        <span className="text-muted-foreground">{label}:</span>
        <span
          className={cn(
            "font-mono",
            typeof value === "string" && "text-green-400",
            typeof value === "number" && "text-cyan-400",
            typeof value === "boolean" && "text-amber-400",
            (value === null || value === undefined) && "text-muted-foreground/50"
          )}
        >
          {getDisplayValue()}
        </span>
      </div>
    );
  }

  const entries = Object.entries(value);

  return (
    <div style={{ paddingLeft: depth * 12 }}>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className={cn(
          "flex items-center gap-1 py-0.5 w-full text-left",
          "hover:bg-secondary/30 rounded -ml-1 pl-1"
        )}
      >
        <span className="text-muted-foreground">
          {isExpanded ? (
            <ChevronDown className="h-3 w-3" />
          ) : (
            <ChevronRight className="h-3 w-3" />
          )}
        </span>
        <span className="text-muted-foreground">{label}</span>
        <span className="text-primary/70 text-xs">{getTypeIndicator()}</span>
      </button>
      {isExpanded && (
        <div>
          {entries.map(([key, val]) => (
            <TreeNode key={key} label={key} value={val} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Debug tree component to display Rive file contents
 */
export function DebugTree({ contents, className }: DebugTreeProps) {
  if (!contents) {
    return (
      <InspectorSection
        title="Debug Tree"
        icon={<Code2 className="h-3.5 w-3.5" />}
        defaultOpen={false}
        className={className}
      >
        <p className="text-xs text-muted-foreground/60 italic">
          No contents available
        </p>
      </InspectorSection>
    );
  }

  return (
    <InspectorSection
      title="Debug Tree"
      icon={<Code2 className="h-3.5 w-3.5" />}
      defaultOpen={false}
      className={className}
    >
      <div className="text-xs font-mono max-h-64 overflow-auto custom-scrollbar">
        <TreeNode label="contents" value={contents} />
      </div>
    </InspectorSection>
  );
}

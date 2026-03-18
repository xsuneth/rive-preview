"use client";

import { Sliders, ToggleLeft, Zap, Hash } from "lucide-react";
import { cn } from "@/lib/utils";
import { InspectorSection } from "./inspector-section";
import type { SMInput, InputControls } from "@/types/rive";
import { SMInputType } from "@/types/rive";

interface StateMachineInputsProps {
  inputs: SMInput[];
  inputControls: InputControls;
  stateMachineName: string;
  className?: string;
}

/**
 * Boolean input toggle switch
 */
function BooleanInput({
  input,
  onToggle,
}: {
  input: SMInput;
  onToggle: (value: boolean) => void;
}) {
  const isOn = input.value === true;

  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex items-center gap-2">
        <ToggleLeft className="h-3.5 w-3.5 text-muted-foreground/50" />
        <span className="text-xs font-mono text-foreground/80">{input.name}</span>
      </div>
      <button
        onClick={() => onToggle(!isOn)}
        className={cn(
          "relative w-9 h-5 rounded-full transition-colors duration-200",
          isOn ? "bg-primary" : "bg-secondary"
        )}
      >
        <span
          className={cn(
            "absolute top-0.5 left-0.5 w-4 h-4 rounded-full bg-white shadow-sm",
            "transition-transform duration-200",
            isOn && "translate-x-4"
          )}
        />
      </button>
    </div>
  );
}

/**
 * Number input slider
 */
function NumberInput({
  input,
  onChange,
}: {
  input: SMInput;
  onChange: (value: number) => void;
}) {
  const value = typeof input.value === "number" ? input.value : 0;

  return (
    <div className="py-1.5 space-y-1.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Hash className="h-3.5 w-3.5 text-muted-foreground/50" />
          <span className="text-xs font-mono text-foreground/80">{input.name}</span>
        </div>
        <span className="text-xs font-mono text-primary tabular-nums">
          {value.toFixed(1)}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={100}
        step={0.1}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className={cn(
          "w-full h-1.5 rounded-full appearance-none cursor-pointer",
          "bg-secondary",
          "[&::-webkit-slider-thumb]:appearance-none",
          "[&::-webkit-slider-thumb]:w-3",
          "[&::-webkit-slider-thumb]:h-3",
          "[&::-webkit-slider-thumb]:rounded-full",
          "[&::-webkit-slider-thumb]:bg-primary",
          "[&::-webkit-slider-thumb]:shadow-sm",
          "[&::-webkit-slider-thumb]:cursor-pointer",
          "[&::-moz-range-thumb]:w-3",
          "[&::-moz-range-thumb]:h-3",
          "[&::-moz-range-thumb]:rounded-full",
          "[&::-moz-range-thumb]:bg-primary",
          "[&::-moz-range-thumb]:border-0",
          "[&::-moz-range-thumb]:cursor-pointer"
        )}
      />
    </div>
  );
}

/**
 * Trigger input fire button
 */
function TriggerInput({
  input,
  onFire,
}: {
  input: SMInput;
  onFire: () => void;
}) {
  return (
    <div className="flex items-center justify-between py-1.5">
      <div className="flex items-center gap-2">
        <Zap className="h-3.5 w-3.5 text-muted-foreground/50" />
        <span className="text-xs font-mono text-foreground/80">{input.name}</span>
      </div>
      <button
        onClick={onFire}
        className={cn(
          "px-2.5 py-1 rounded text-xs font-medium",
          "bg-primary/20 text-primary",
          "hover:bg-primary/30",
          "active:bg-primary/40 active:scale-95",
          "transition-all duration-150"
        )}
      >
        Fire
      </button>
    </div>
  );
}

/**
 * Container component for state machine inputs
 * Displays all inputs for the active state machine
 */
export function StateMachineInputs({
  inputs,
  inputControls,
  stateMachineName,
  className,
}: StateMachineInputsProps) {
  if (inputs.length === 0) {
    return (
      <InspectorSection
        title="Inputs"
        icon={<Sliders className="h-3.5 w-3.5" />}
        badge={0}
        className={className}
      >
        <p className="text-xs text-muted-foreground/60 italic">
          No inputs in {stateMachineName}
        </p>
      </InspectorSection>
    );
  }

  // Group inputs by type
  const booleanInputs = inputs.filter((i) => i.type === SMInputType.Boolean);
  const numberInputs = inputs.filter((i) => i.type === SMInputType.Number);
  const triggerInputs = inputs.filter((i) => i.type === SMInputType.Trigger);

  return (
    <InspectorSection
      title="Inputs"
      icon={<Sliders className="h-3.5 w-3.5" />}
      badge={inputs.length}
      className={className}
    >
      <div className="space-y-3">
        {/* Boolean inputs */}
        {booleanInputs.length > 0 && (
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground/50 font-medium">
              Booleans
            </p>
            <div className="space-y-0.5">
              {booleanInputs.map((input) => (
                <BooleanInput
                  key={input.name}
                  input={input}
                  onToggle={(value) => inputControls.updateValue(input, value)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Number inputs */}
        {numberInputs.length > 0 && (
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground/50 font-medium">
              Numbers
            </p>
            <div className="space-y-1">
              {numberInputs.map((input) => (
                <NumberInput
                  key={input.name}
                  input={input}
                  onChange={(value) => inputControls.updateValue(input, value)}
                />
              ))}
            </div>
          </div>
        )}

        {/* Trigger inputs */}
        {triggerInputs.length > 0 && (
          <div className="space-y-1">
            <p className="text-[10px] uppercase tracking-wider text-muted-foreground/50 font-medium">
              Triggers
            </p>
            <div className="space-y-0.5">
              {triggerInputs.map((input) => (
                <TriggerInput
                  key={input.name}
                  input={input}
                  onFire={() => inputControls.fire(input)}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </InspectorSection>
  );
}

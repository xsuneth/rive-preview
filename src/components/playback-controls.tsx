"use client";

import { Play, Pause, Square, Activity } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import type { PlaybackState, PlaybackControls } from "@/types/rive";

interface PlaybackControlsBarProps {
  playbackState: PlaybackState;
  playbackControls: PlaybackControls;
  disabled?: boolean;
  className?: string;
}

/**
 * Playback controls bar with play/pause/stop buttons and status indicator
 */
export function PlaybackControlsBar({
  playbackState,
  playbackControls,
  disabled = false,
  className,
}: PlaybackControlsBarProps) {
  const { isPlaying, isPaused } = playbackState;
  const { play, pause, stop } = playbackControls;

  // Determine status text and color
  const getStatus = () => {
    if (isPlaying) return { text: "Playing", color: "text-green-400" };
    if (isPaused) return { text: "Paused", color: "text-amber-400" };
    return { text: "Stopped", color: "text-muted-foreground" };
  };

  const status = getStatus();

  return (
    <div
      className={cn(
        "p-3 rounded-lg",
        "bg-card/50 border border-border/50",
        className
      )}
    >
      {/* Status indicator */}
      <div className="flex items-center gap-2 mb-3">
        <Activity
          className={cn(
            "h-3.5 w-3.5",
            isPlaying && "animate-pulse",
            status.color
          )}
        />
        <span className={cn("text-xs font-mono", status.color)}>
          {status.text}
        </span>
      </div>

      {/* Control buttons */}
      <div className="flex items-center gap-2">
        {isPlaying ? (
          <Button
            variant="secondary"
            size="sm"
            onClick={pause}
            disabled={disabled}
            className="flex-1 gap-2"
          >
            <Pause className="h-3.5 w-3.5" />
            <span>Pause</span>
          </Button>
        ) : (
          <Button
            variant="secondary"
            size="sm"
            onClick={play}
            disabled={disabled}
            className="flex-1 gap-2"
          >
            <Play className="h-3.5 w-3.5" />
            <span>Play</span>
          </Button>
        )}
        <Button
          variant="outline"
          size="sm"
          onClick={stop}
          disabled={disabled || (!isPlaying && !isPaused)}
          className="gap-2"
        >
          <Square className="h-3.5 w-3.5" />
          <span>Stop</span>
        </Button>
      </div>
    </div>
  );
}

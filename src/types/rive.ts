/**
 * Type definitions for Rive runtime interactions
 * These types are derived from @rive-app/canvas runtime API
 */

import type { Rive, StateMachineInput } from "@rive-app/canvas";

/**
 * State of the Rive file loading process
 */
export type RiveLoadState = "idle" | "loading" | "loaded" | "error";

/**
 * State machine input type enum (mirrors Rive's StateMachineInputType)
 */
export enum SMInputType {
  Number = 56,
  Trigger = 58,
  Boolean = 59,
}

/**
 * Normalized state machine input for UI rendering
 */
export interface SMInput {
  /** Name of the input */
  name: string;
  /** Type of input */
  type: SMInputType;
  /** Current value (boolean or number, undefined for triggers) */
  value: boolean | number | undefined;
  /** Reference to the original Rive input for mutations */
  riveInput: StateMachineInput;
}

/**
 * Information about the currently loaded Rive file
 */
export interface RiveFileInfo {
  /** Name of the loaded file */
  fileName: string;
  /** Size of the file in bytes */
  fileSize: number;
  /** Active artboard name */
  artboardName: string;
  /** List of all artboard names in the file */
  artboardNames: string[];
  /** List of animation names on the active artboard */
  animationNames: string[];
  /** List of state machine names on the active artboard */
  stateMachineNames: string[];
}

/**
 * Current selection state for animations and state machines
 */
export interface SelectionState {
  /** Currently active animation name (null if none or using state machine) */
  activeAnimation: string | null;
  /** Currently active state machine name (null if none or using animation) */
  activeStateMachine: string | null;
}

/**
 * Selection controls
 */
export interface SelectionControls {
  /** Play a specific animation by name */
  playAnimation: (name: string) => void;
  /** Activate a state machine by name */
  playStateMachine: (name: string) => void;
  /** Switch to a different artboard */
  switchArtboard: (name: string) => void;
}

/**
 * Error information when loading fails
 */
export interface RiveLoadError {
  message: string;
  code?: string;
}

/**
 * Props for the useRiveFile hook
 */
export interface UseRiveFileOptions {
  /** Callback when Rive loads successfully */
  onLoad?: (info: RiveFileInfo) => void;
  /** Callback when Rive fails to load */
  onLoadError?: (error: RiveLoadError) => void;
}

/**
 * Playback state of the Rive animation
 */
export interface PlaybackState {
  /** Whether the animation is currently playing */
  isPlaying: boolean;
  /** Whether the animation is paused */
  isPaused: boolean;
}

/**
 * Playback controls for the Rive animation
 */
export interface PlaybackControls {
  /** Start playing the animation */
  play: () => void;
  /** Pause the animation */
  pause: () => void;
  /** Stop and reset the animation */
  stop: () => void;
}

/**
 * Input controls for state machine inputs
 */
export interface InputControls {
  /** Update a boolean or number input value */
  updateValue: (input: SMInput, value: boolean | number) => void;
  /** Fire a trigger input */
  fire: (input: SMInput) => void;
}

/**
 * Return type for the useRiveFile hook
 */
export interface UseRiveFileReturn {
  /** Reference to attach to the canvas element */
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  /** Current Rive instance (null if not loaded) */
  rive: Rive | null;
  /** Current load state */
  loadState: RiveLoadState;
  /** Error information if load failed */
  error: RiveLoadError | null;
  /** Information about the loaded file */
  fileInfo: RiveFileInfo | null;
  /** Current playback state */
  playbackState: PlaybackState;
  /** Current selection state */
  selectionState: SelectionState;
  /** State machine inputs for the active state machine */
  stateMachineInputs: SMInput[];
  /** Playback controls */
  playbackControls: PlaybackControls;
  /** Selection controls */
  selectionControls: SelectionControls;
  /** Input controls for state machine inputs */
  inputControls: InputControls;
  /** Load a new file from ArrayBuffer (optionally specify artboard) */
  loadFile: (buffer: ArrayBuffer, fileName: string, fileSize: number, artboard?: string) => void;
  /** Clear the current file and reset state */
  clearFile: () => void;
}

/**
 * Props for file drop events
 */
export interface FileDropEvent {
  file: File;
  buffer: ArrayBuffer;
}

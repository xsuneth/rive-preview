"use client";

import { useRef, useState, useCallback, useEffect, useMemo } from "react";
import { Rive, StateMachineInputType } from "@rive-app/canvas";
import type {
  RiveLoadState,
  RiveFileInfo,
  RiveLoadError,
  UseRiveFileOptions,
  UseRiveFileReturn,
  PlaybackState,
  SelectionState,
  SMInput,
} from "@/types/rive";
import { SMInputType } from "@/types/rive";

/**
 * Hook to manage Rive file loading, rendering, and cleanup
 * 
 * Key behaviors:
 * - Loads .riv files from ArrayBuffer (not URL)
 * - Automatically resizes canvas on load and window resize
 * - Properly cleans up Rive instance on unmount or new file load
 * - Extracts file info (artboard, animations, state machines)
 */
export function useRiveFile(options: UseRiveFileOptions = {}): UseRiveFileReturn {
  const { onLoad, onLoadError } = options;

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const riveRef = useRef<Rive | null>(null);
  const bufferRef = useRef<ArrayBuffer | null>(null);
  const fileMetaRef = useRef<{ fileName: string; fileSize: number } | null>(null);

  const [loadState, setLoadState] = useState<RiveLoadState>("idle");
  const [error, setError] = useState<RiveLoadError | null>(null);
  const [fileInfo, setFileInfo] = useState<RiveFileInfo | null>(null);
  const [playbackState, setPlaybackState] = useState<PlaybackState>({
    isPlaying: false,
    isPaused: false,
  });
  const [selectionState, setSelectionState] = useState<SelectionState>({
    activeAnimation: null,
    activeStateMachine: null,
  });
  // Counter to force re-computation of inputs when values change
  const [inputsVersion, setInputsVersion] = useState(0);

  /**
   * Clean up the current Rive instance
   */
  const cleanup = useCallback(() => {
    if (riveRef.current) {
      riveRef.current.cleanup();
      riveRef.current = null;
    }
  }, []);

  /**
   * Clear the current file and reset state
   */
  const clearFile = useCallback(() => {
    cleanup();
    setLoadState("idle");
    setError(null);
    setFileInfo(null);
    setPlaybackState({ isPlaying: false, isPaused: false });
    setSelectionState({ activeAnimation: null, activeStateMachine: null });
    bufferRef.current = null;
    fileMetaRef.current = null;
  }, [cleanup]);

  /**
   * Playback controls
   */
  const play = useCallback(() => {
    if (riveRef.current) {
      riveRef.current.play();
      setPlaybackState({ isPlaying: true, isPaused: false });
    }
  }, []);

  const pause = useCallback(() => {
    if (riveRef.current) {
      riveRef.current.pause();
      setPlaybackState({ isPlaying: false, isPaused: true });
    }
  }, []);

  const stop = useCallback(() => {
    if (riveRef.current) {
      riveRef.current.stop();
      setPlaybackState({ isPlaying: false, isPaused: false });
    }
  }, []);

  /**
   * Load a new Rive file from ArrayBuffer
   */
  const loadFile = useCallback(
    (buffer: ArrayBuffer, fileName: string, fileSize: number, artboard?: string) => {
      // Clean up any existing instance
      cleanup();

      const canvas = canvasRef.current;
      if (!canvas) {
        const err: RiveLoadError = { message: "Canvas element not found" };
        setError(err);
        setLoadState("error");
        onLoadError?.(err);
        return;
      }

      // Store buffer and metadata for artboard switching
      bufferRef.current = buffer;
      fileMetaRef.current = { fileName, fileSize };

      setLoadState("loading");
      setError(null);

      try {
        const rive = new Rive({
          canvas,
          buffer,
          artboard, // Pass artboard name if switching
          autoplay: true,
          onLoad: () => {
            // Resize canvas to fit container
            rive.resizeDrawingSurfaceToCanvas();

            // Extract artboard names from contents
            const contents = rive.contents;
            const artboardNames: string[] = [];
            if (contents && contents.artboards) {
              for (const ab of contents.artboards) {
                if (ab.name) {
                  artboardNames.push(ab.name);
                }
              }
            }

            // Extract file info from runtime
            const info: RiveFileInfo = {
              fileName,
              fileSize,
              artboardName: rive.activeArtboard || "Unknown",
              artboardNames,
              animationNames: rive.animationNames || [],
              stateMachineNames: rive.stateMachineNames || [],
            };

            setFileInfo(info);
            setLoadState("loaded");
            riveRef.current = rive;

            // Reset selection state
            setSelectionState({
              activeAnimation: null,
              activeStateMachine: null,
            });

            // Set initial playback state (autoplay is true)
            setPlaybackState({
              isPlaying: true,
              isPaused: false,
            });

            onLoad?.(info);
          },
          onLoadError: (err) => {
            const loadErr: RiveLoadError = {
              message: typeof err === "string" ? err : "Failed to load Rive file",
            };
            setError(loadErr);
            setLoadState("error");
            onLoadError?.(loadErr);
          },
        });
      } catch (err) {
        const loadErr: RiveLoadError = {
          message: err instanceof Error ? err.message : "Unknown error occurred",
        };
        setError(loadErr);
        setLoadState("error");
        onLoadError?.(loadErr);
      }
    },
    [cleanup, onLoad, onLoadError]
  );

  /**
   * Play a specific animation by name
   */
  const playAnimation = useCallback((name: string) => {
    if (riveRef.current) {
      // Stop any current playback first
      riveRef.current.stop();
      // Play the specified animation
      riveRef.current.play(name);
      setSelectionState({
        activeAnimation: name,
        activeStateMachine: null,
      });
      setPlaybackState({
        isPlaying: true,
        isPaused: false,
      });
    }
  }, []);

  /**
   * Activate a state machine by name
   */
  const playStateMachine = useCallback((name: string) => {
    if (riveRef.current) {
      // Stop any current playback first
      riveRef.current.stop();
      // Play the specified state machine
      riveRef.current.play(name);
      setSelectionState({
        activeAnimation: null,
        activeStateMachine: name,
      });
      setPlaybackState({
        isPlaying: true,
        isPaused: false,
      });
    }
  }, []);

  /**
   * Switch to a different artboard
   */
  const switchArtboard = useCallback((name: string) => {
    if (bufferRef.current && fileMetaRef.current) {
      const { fileName, fileSize } = fileMetaRef.current;
      // Reload the file with the new artboard
      loadFile(bufferRef.current, fileName, fileSize, name);
    }
  }, [loadFile]);

  /**
   * Get state machine inputs for the active state machine
   */
  const stateMachineInputs = useMemo((): SMInput[] => {
    // Force dependency on inputsVersion to re-compute when values change
    void inputsVersion;
    
    if (!riveRef.current || !selectionState.activeStateMachine) {
      return [];
    }

    try {
      const inputs = riveRef.current.stateMachineInputs(selectionState.activeStateMachine);
      if (!inputs) return [];

      return inputs.map((input) => {
        // Map Rive's input type to our enum
        let type: SMInputType;
        if (input.type === StateMachineInputType.Boolean) {
          type = SMInputType.Boolean;
        } else if (input.type === StateMachineInputType.Number) {
          type = SMInputType.Number;
        } else {
          type = SMInputType.Trigger;
        }

        return {
          name: input.name,
          type,
          value: type === SMInputType.Trigger ? undefined : input.value,
          riveInput: input,
        };
      });
    } catch {
      return [];
    }
  }, [selectionState.activeStateMachine, inputsVersion]);

  /**
   * Update an input value and trigger re-render
   */
  const updateInputValue = useCallback((input: SMInput, value: boolean | number) => {
    input.riveInput.value = value;
    setInputsVersion((v) => v + 1);
  }, []);

  /**
   * Fire a trigger input
   */
  const fireInput = useCallback((input: SMInput) => {
    input.riveInput.fire();
  }, []);

  /**
   * Handle canvas resize using ResizeObserver
   */
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resizeObserver = new ResizeObserver(() => {
      if (riveRef.current) {
        riveRef.current.resizeDrawingSurfaceToCanvas();
      }
    });

    resizeObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
    };
  }, [loadState]); // Re-attach when load state changes

  /**
   * Clean up on unmount
   */
  useEffect(() => {
    return () => {
      cleanup();
    };
  }, [cleanup]);

  return {
    canvasRef,
    rive: riveRef.current,
    loadState,
    error,
    fileInfo,
    playbackState,
    selectionState,
    stateMachineInputs,
    playbackControls: { play, pause, stop },
    selectionControls: { playAnimation, playStateMachine, switchArtboard },
    inputControls: { updateValue: updateInputValue, fire: fireInput },
    loadFile,
    clearFile,
  };
}

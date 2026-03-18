"use client";

import { useCallback, useRef, useState } from "react";
import { GripVertical, PanelLeftClose, PanelRightClose } from "lucide-react";
import { FileDropzone } from "@/components/file-dropzone";
import { RiveCanvas } from "@/components/rive-canvas";
import { AnimationsList } from "@/components/animations-list";
import { StateMachinesList } from "@/components/state-machines-list";
import { StateMachineInputs } from "@/components/state-machine-inputs";
import { ArtboardSelector } from "@/components/artboard-selector";
import { PlaybackControlsBar } from "@/components/playback-controls";
import { DebugTree } from "@/components/debug-tree";
import { useRiveFile } from "@/hooks/use-rive-file";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

/**
 * Resize handle component
 */
function ResizeHandle({
  onResize,
  side,
}: {
  onResize: (delta: number) => void;
  side: "left" | "right";
}) {
  const isDragging = useRef(false);
  const startX = useRef(0);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDragging.current = true;
    startX.current = e.clientX;
    document.body.style.cursor = "col-resize";
    document.body.style.userSelect = "none";

    const handleMouseMove = (e: MouseEvent) => {
      if (!isDragging.current) return;
      const delta = e.clientX - startX.current;
      startX.current = e.clientX;
      onResize(side === "left" ? delta : -delta);
    };

    const handleMouseUp = () => {
      isDragging.current = false;
      document.body.style.cursor = "";
      document.body.style.userSelect = "";
      document.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseup", handleMouseUp);
    };

    document.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseup", handleMouseUp);
  };

  return (
    <div
      onMouseDown={handleMouseDown}
      className={cn(
        "w-1 flex-shrink-0 cursor-col-resize",
        "bg-border/30 hover:bg-primary/30",
        "transition-colors duration-150",
        "flex items-center justify-center",
        "group"
      )}
    >
      <div
        className={cn(
          "h-8 w-3 rounded-sm",
          "bg-border/50 group-hover:bg-primary/50",
          "flex items-center justify-center",
          "transition-colors duration-150"
        )}
      >
        <GripVertical className="h-3 w-3 text-muted-foreground/50 group-hover:text-primary" />
      </div>
    </div>
  );
}

/**
 * Main Rive Preview component
 * Orchestrates file upload, canvas rendering, and state management
 */
export function RivePreview() {
  const [leftWidth, setLeftWidth] = useState(320);
  const [rightWidth, setRightWidth] = useState(288);
  const [leftCollapsed, setLeftCollapsed] = useState(false);
  const [rightCollapsed, setRightCollapsed] = useState(false);

  const minWidth = 240;
  const maxWidth = 480;

  const { canvasRef, rive, loadState, error, fileInfo, playbackState, selectionState, stateMachineInputs, playbackControls, selectionControls, inputControls, loadFile, clearFile } =
    useRiveFile({
      onLoad: (info) => {
        console.log("Rive loaded:", info);
      },
      onLoadError: (err) => {
        console.error("Rive load error:", err);
      },
    });

  const handleFileLoad = useCallback(
    (buffer: ArrayBuffer, fileName: string, fileSize: number) => {
      loadFile(buffer, fileName, fileSize);
    },
    [loadFile]
  );

  const handleLeftResize = useCallback((delta: number) => {
    setLeftWidth((prev) => Math.min(maxWidth, Math.max(minWidth, prev + delta)));
  }, []);

  const handleRightResize = useCallback((delta: number) => {
    setRightWidth((prev) => Math.min(maxWidth, Math.max(minWidth, prev + delta)));
  }, []);

  const isLoading = loadState === "loading";
  const isLoaded = loadState === "loaded";
  const hasError = loadState === "error";

  return (
    <div className="flex flex-1 min-h-0 overflow-hidden">
      {/* Left Sidebar */}
      {!leftCollapsed ? (
        <>
          <aside
            style={{ width: leftWidth }}
            className={cn(
              "flex-shrink-0",
              "border-r border-border/50",
              "bg-sidebar/50 backdrop-blur-sm",
              "flex flex-col",
              "overflow-hidden"
            )}
          >
            {/* Sidebar Header */}
            <div className="px-4 py-3 border-b border-border/50 flex items-center justify-between">
              <h2 className="text-sm font-semibold text-foreground">File</h2>
              <Button
                variant="ghost"
                size="icon"
                className="h-6 w-6"
                onClick={() => setLeftCollapsed(true)}
                title="Collapse panel"
              >
                <PanelLeftClose className="h-4 w-4" />
              </Button>
            </div>

            {/* Scrollable content area */}
            <div className="flex-1 overflow-y-auto">
              {/* File Dropzone */}
              <div className="p-4">
                <FileDropzone
                  onFileLoad={handleFileLoad}
                  isLoading={isLoading}
                  error={hasError ? error?.message : null}
                />
              </div>

              {/* File Info */}
              {isLoaded && fileInfo && (
                <div className="px-4 pb-4 space-y-3 animate-fade-in-up">
                  <div className="p-3 rounded-lg bg-card/50 border border-border/50">
                    <h3 className="text-xs font-medium text-muted-foreground uppercase tracking-wider mb-2">
                      File Details
                    </h3>
                    <dl className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <dt className="text-muted-foreground">Name</dt>
                        <dd className="font-mono text-foreground truncate max-w-[140px]">
                          {fileInfo.fileName}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Artboard Selector */}
                  <ArtboardSelector
                    artboardNames={fileInfo.artboardNames}
                    activeArtboard={fileInfo.artboardName}
                    onSelect={selectionControls.switchArtboard}
                  />

                  {/* Playback Controls */}
                  <PlaybackControlsBar
                    playbackState={playbackState}
                    playbackControls={playbackControls}
                  />

                  {/* Clear file button */}
                  <button
                    onClick={clearFile}
                    className={cn(
                      "w-full px-3 py-2 rounded-lg cursor-pointer",
                      "text-sm text-muted-foreground",
                      "border border-border/50",
                      "bg-secondary/30 hover:bg-secondary/50",
                      "transition-colors duration-200"
                    )}
                  >
                    Load new file
                  </button>
                </div>
              )}

              {/* Animations & State Machines Inspector */}
              {isLoaded && fileInfo && (
                <div className="border-t border-border/30">
                  <AnimationsList
                    animationNames={fileInfo.animationNames}
                    activeAnimation={selectionState.activeAnimation}
                    onSelect={selectionControls.playAnimation}
                  />
                  <StateMachinesList
                    stateMachineNames={fileInfo.stateMachineNames}
                    activeStateMachine={selectionState.activeStateMachine}
                    onSelect={selectionControls.playStateMachine}
                  />
                  {selectionState.activeStateMachine && (
                    <StateMachineInputs
                      inputs={stateMachineInputs}
                      inputControls={inputControls}
                      stateMachineName={selectionState.activeStateMachine}
                    />
                  )}
                  <DebugTree contents={rive?.contents} />
                </div>
              )}
            </div>
          </aside>

          {/* Left resize handle */}
          <ResizeHandle onResize={handleLeftResize} side="left" />
        </>
      ) : (
        <div className="flex-shrink-0 border-r border-border/50 bg-sidebar/50 flex flex-col items-center py-3">
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8"
            onClick={() => setLeftCollapsed(false)}
            title="Expand panel"
          >
            <PanelLeftClose className="h-4 w-4 rotate-180" />
          </Button>
        </div>
      )}

      {/* Main Canvas Area */}
      <main className="flex-1 flex flex-col min-w-0 p-4">
        <RiveCanvas
          canvasRef={canvasRef}
          isLoaded={isLoaded}
          isLoading={isLoading}
          artboardName={fileInfo?.artboardName}
          className="flex-1"
        />
      </main>

      {/* Right Sidebar (hidden on small screens) */}
      <div className="hidden lg:flex">
        {!rightCollapsed ? (
          <>
            {/* Right resize handle */}
            <ResizeHandle onResize={handleRightResize} side="right" />

            <aside
              style={{ width: rightWidth }}
              className={cn(
                "flex-shrink-0",
                "border-l border-border/50",
                "bg-sidebar/50 backdrop-blur-sm",
                "flex flex-col",
                "overflow-hidden"
              )}
            >
              {/* Sidebar Header */}
              <div className="px-4 py-3 border-b border-border/50 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-foreground">Inspector</h2>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-6 w-6"
                  onClick={() => setRightCollapsed(true)}
                  title="Collapse panel"
                >
                  <PanelRightClose className="h-4 w-4" />
                </Button>
              </div>

              {/* Coming soon placeholder */}
              <div className="flex-1 flex items-center justify-center p-4">
                <div className="text-center">
                  <p className="text-xs text-muted-foreground/60">
                    Event log, code snippets,
                    <br />
                    and debug tree
                  </p>
                  <p className="text-xs text-muted-foreground/40 mt-2">
                    Coming in v0.4+
                  </p>
                </div>
              </div>
            </aside>
          </>
        ) : (
          <div className="flex-shrink-0 border-l border-border/50 bg-sidebar/50 flex flex-col items-center py-3">
            <Button
              variant="ghost"
              size="icon"
              className="h-8 w-8"
              onClick={() => setRightCollapsed(false)}
              title="Expand panel"
            >
              <PanelRightClose className="h-4 w-4 rotate-180" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}

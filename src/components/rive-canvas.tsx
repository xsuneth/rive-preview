"use client";

import { forwardRef, useState, useCallback, useEffect } from "react";
import { cn } from "@/lib/utils";
import { Layers, ZoomIn, ZoomOut, Maximize2 } from "lucide-react";

interface RiveCanvasProps {
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
  isLoaded: boolean;
  isLoading: boolean;
  artboardName?: string;
  className?: string;
}

const MIN_ZOOM = 0.1;
const MAX_ZOOM = 5;
const ZOOM_STEP = 0.1;

/**
 * Canvas component for rendering Rive animations
 * Includes zoom controls, loading skeleton, and artboard info overlay
 */
export const RiveCanvas = forwardRef<HTMLDivElement, RiveCanvasProps>(
  function RiveCanvas(
    { canvasRef, isLoaded, isLoading, artboardName, className },
    ref
  ) {
    const [zoom, setZoom] = useState(1);
    const [isPanning, setIsPanning] = useState(false);
    const [panOffset, setPanOffset] = useState({ x: 0, y: 0 });
    const [panStart, setPanStart] = useState({ x: 0, y: 0 });

    // Reset zoom and pan when new file loads
    useEffect(() => {
      if (!isLoaded) {
        setZoom(1);
        setPanOffset({ x: 0, y: 0 });
      }
    }, [isLoaded]);

    // Handle mouse wheel zoom
    const handleWheel = useCallback(
      (e: React.WheelEvent) => {
        if (!isLoaded) return;
        e.preventDefault();

        const delta = e.deltaY > 0 ? -ZOOM_STEP : ZOOM_STEP;
        setZoom((prev) => {
          const newZoom = Math.round((prev + delta) * 100) / 100;
          return Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, newZoom));
        });
      },
      [isLoaded]
    );

    // Handle pan start (middle mouse or space+drag)
    const handleMouseDown = useCallback(
      (e: React.MouseEvent) => {
        if (!isLoaded) return;
        // Middle mouse button or left click with alt
        if (e.button === 1 || (e.button === 0 && e.altKey)) {
          e.preventDefault();
          setIsPanning(true);
          setPanStart({ x: e.clientX - panOffset.x, y: e.clientY - panOffset.y });
        }
      },
      [isLoaded, panOffset]
    );

    const handleMouseMove = useCallback(
      (e: React.MouseEvent) => {
        if (!isPanning) return;
        setPanOffset({
          x: e.clientX - panStart.x,
          y: e.clientY - panStart.y,
        });
      },
      [isPanning, panStart]
    );

    const handleMouseUp = useCallback(() => {
      setIsPanning(false);
    }, []);

    // Zoom controls
    const zoomIn = useCallback(() => {
      setZoom((prev) => Math.min(MAX_ZOOM, Math.round((prev + ZOOM_STEP) * 100) / 100));
    }, []);

    const zoomOut = useCallback(() => {
      setZoom((prev) => Math.max(MIN_ZOOM, Math.round((prev - ZOOM_STEP) * 100) / 100));
    }, []);

    const resetZoom = useCallback(() => {
      setZoom(1);
      setPanOffset({ x: 0, y: 0 });
    }, []);

    const zoomPercent = Math.round(zoom * 100);

    return (
      <div
        ref={ref}
        className={cn(
          "relative w-full h-full",
          "rounded-lg overflow-hidden",
          "canvas-stage",
          isPanning && "cursor-grabbing",
          className
        )}
        onWheel={handleWheel}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        {/* Grid pattern background */}
        <div
          className={cn(
            "absolute inset-0 grid-pattern opacity-30",
            isLoaded && "opacity-20"
          )}
          aria-hidden="true"
        />

        {/* Canvas container with zoom and pan transforms */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{
            transform: `translate(${panOffset.x}px, ${panOffset.y}px) scale(${zoom})`,
            transformOrigin: "center center",
            transition: isPanning ? "none" : "transform 0.1s ease-out",
          }}
        >
          {/* Canvas element */}
          <canvas
            ref={canvasRef}
            className={cn(
              "w-full h-full",
              "transition-opacity duration-300",
              isLoaded ? "opacity-100" : "opacity-0"
            )}
          />
        </div>

        {/* Loading spinner - only show when actively loading */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              {/* Animated loading ring */}
              <div className="relative w-16 h-16">
                <div className="absolute inset-0 rounded-full border-2 border-border" />
                <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-primary animate-spin" />
              </div>
              <p className="text-sm text-muted-foreground font-mono">
                Loading...
              </p>
            </div>
          </div>
        )}

        {/* Empty state - show only when idle (not loading and not loaded) */}
        {!isLoaded && !isLoading && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3 text-center px-4">
              <div className="p-4 rounded-xl bg-secondary/30 text-muted-foreground">
                <Layers className="w-10 h-10" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  No file loaded
                </p>
                <p className="text-xs text-muted-foreground/60 mt-1">
                  Drop a .riv file to preview
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Artboard info badge - top left */}
        {isLoaded && artboardName && (
          <div
            className={cn(
              "absolute top-3 left-3",
              "flex items-center gap-2",
              "px-3 py-1.5 rounded-md",
              "bg-background/80 backdrop-blur-sm",
              "border border-border/50",
              "animate-fade-in-up"
            )}
          >
            <Layers className="w-3.5 h-3.5 text-primary" />
            <span className="text-xs font-mono text-foreground/90">
              {artboardName}
            </span>
          </div>
        )}

        {/* Zoom controls - bottom right */}
        {isLoaded && (
          <div
            className={cn(
              "absolute bottom-3 right-3",
              "flex items-center gap-1",
              "px-2 py-1.5 rounded-md",
              "bg-background/80 backdrop-blur-sm",
              "border border-border/50",
              "animate-fade-in-up"
            )}
          >
            <button
              onClick={zoomOut}
              disabled={zoom <= MIN_ZOOM}
              className={cn(
                "p-1 rounded hover:bg-secondary/50 transition-colors",
                "disabled:opacity-30 disabled:cursor-not-allowed"
              )}
              title="Zoom out"
            >
              <ZoomOut className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
            <button
              onClick={resetZoom}
              className={cn(
                "px-2 py-0.5 rounded hover:bg-secondary/50 transition-colors",
                "text-xs font-mono text-foreground/90 min-w-[3.5rem] text-center"
              )}
              title="Reset zoom (click to reset)"
            >
              {zoomPercent}%
            </button>
            <button
              onClick={zoomIn}
              disabled={zoom >= MAX_ZOOM}
              className={cn(
                "p-1 rounded hover:bg-secondary/50 transition-colors",
                "disabled:opacity-30 disabled:cursor-not-allowed"
              )}
              title="Zoom in"
            >
              <ZoomIn className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
            <div className="w-px h-4 bg-border/50 mx-1" />
            <button
              onClick={resetZoom}
              className={cn(
                "p-1 rounded hover:bg-secondary/50 transition-colors"
              )}
              title="Fit to view"
            >
              <Maximize2 className="w-3.5 h-3.5 text-muted-foreground" />
            </button>
          </div>
        )}

        {/* Corner frame decorations */}
        {isLoaded && (
          <>
            <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-primary/40 rounded-tl pointer-events-none" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t-2 border-r-2 border-primary/40 rounded-tr pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b-2 border-l-2 border-primary/40 rounded-bl pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-primary/40 rounded-br pointer-events-none" />
          </>
        )}
      </div>
    );
  }
);

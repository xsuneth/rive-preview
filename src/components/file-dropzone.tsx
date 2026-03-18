"use client";

import { useCallback, useState, useRef } from "react";
import { Upload, File, X, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";

interface FileDropzoneProps {
  onFileLoad: (buffer: ArrayBuffer, fileName: string, fileSize: number) => void;
  isLoading?: boolean;
  error?: string | null;
  className?: string;
}

/**
 * Format bytes to human readable string
 */
function formatBytes(bytes: number): string {
  if (bytes === 0) return "0 B";
  const k = 1024;
  const sizes = ["B", "KB", "MB", "GB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return `${parseFloat((bytes / Math.pow(k, i)).toFixed(1))} ${sizes[i]}`;
}

export function FileDropzone({
  onFileLoad,
  isLoading = false,
  error = null,
  className,
}: FileDropzoneProps) {
  const [isDragOver, setIsDragOver] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback(
    async (file: File) => {
      // Validate file extension
      if (!file.name.toLowerCase().endsWith(".riv")) {
        return;
      }

      setSelectedFile(file);

      try {
        const buffer = await file.arrayBuffer();
        onFileLoad(buffer, file.name, file.size);
      } catch (err) {
        console.error("Failed to read file:", err);
      }
    },
    [onFileLoad]
  );

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setIsDragOver(false);

      const files = Array.from(e.dataTransfer.files);
      const rivFile = files.find((f) => f.name.toLowerCase().endsWith(".riv"));

      if (rivFile) {
        processFile(rivFile);
      }
    },
    [processFile]
  );

  const handleFileSelect = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        processFile(file);
      }
    },
    [processFile]
  );

  const handleClick = useCallback(() => {
    inputRef.current?.click();
  }, []);

  const handleClear = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      setSelectedFile(null);
      if (inputRef.current) {
        inputRef.current.value = "";
      }
    },
    []
  );

  return (
    <div className={cn("w-full", className)}>
      <div
        onClick={handleClick}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        className={cn(
          "relative group cursor-pointer",
          "rounded-lg border-2 border-dashed",
          "transition-all duration-300 ease-out",
          "flex flex-col items-center justify-center",
          "min-h-[180px] p-6",
          // Default state
          "border-border/60 bg-card/30",
          "hover:border-primary/50 hover:bg-card/50",
          // Drag over state
          isDragOver && [
            "border-primary bg-primary/5",
            "scale-[1.01]",
            "glow-cyan",
          ],
          // Loading state
          isLoading && "pointer-events-none opacity-70",
          // Error state
          error && "border-destructive/50 bg-destructive/5"
        )}
      >
        {/* Hidden file input */}
        <input
          ref={inputRef}
          type="file"
          accept=".riv"
          onChange={handleFileSelect}
          className="hidden"
          aria-label="Upload Rive file"
        />

        {/* Icon */}
        <div
          className={cn(
            "mb-4 p-3 rounded-xl",
            "bg-secondary/50 text-muted-foreground",
            "transition-all duration-300",
            "group-hover:bg-primary/10 group-hover:text-primary",
            isDragOver && "bg-primary/20 text-primary scale-110",
            error && "bg-destructive/10 text-destructive"
          )}
        >
          {error ? (
            <AlertCircle className="w-8 h-8" />
          ) : selectedFile ? (
            <File className="w-8 h-8" />
          ) : (
            <Upload className="w-8 h-8" />
          )}
        </div>

        {/* Text content */}
        <div className="text-center space-y-2">
          {error ? (
            <>
              <p className="text-sm font-medium text-destructive">
                Failed to load file
              </p>
              <p className="text-xs text-muted-foreground max-w-[200px]">
                {error}
              </p>
            </>
          ) : selectedFile ? (
            <>
              <p className="text-sm font-medium text-foreground font-mono">
                {selectedFile.name}
              </p>
              <p className="text-xs text-muted-foreground">
                {formatBytes(selectedFile.size)}
              </p>
            </>
          ) : (
            <>
              <p className="text-sm font-medium text-foreground">
                {isDragOver ? "Drop your file here" : "Drop a .riv file"}
              </p>
              <p className="text-xs text-muted-foreground">
                or click to browse
              </p>
            </>
          )}
        </div>

        {/* Loading indicator */}
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/50 rounded-lg">
            <div className="w-6 h-6 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Clear button for selected file */}
        {selectedFile && !isLoading && !error && (
          <Button
            variant="ghost"
            size="icon"
            onClick={handleClear}
            className={cn(
              "absolute top-2 right-2",
              "h-7 w-7 rounded-md",
              "opacity-0 group-hover:opacity-100",
              "transition-opacity duration-200"
            )}
          >
            <X className="w-4 h-4" />
            <span className="sr-only">Clear file</span>
          </Button>
        )}

        {/* Decorative corner accents */}
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-primary/30 rounded-tl-lg" />
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-primary/30 rounded-tr-lg" />
        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-primary/30 rounded-bl-lg" />
        <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-primary/30 rounded-br-lg" />
      </div>
    </div>
  );
}

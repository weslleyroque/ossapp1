import React, { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, X, Image as ImageIcon, Video } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  label: string;
  accept?: string;
  onFileSelect: (file: File) => void;
  onRemove?: () => void;
  previewUrl?: string;
  className?: string;
  disabled?: boolean;
  multiple?: boolean;
  maxSize?: number; // in MB
  fileType?: "image" | "video" | "any";
}

export function FileUpload({
  label,
  accept,
  onFileSelect,
  onRemove,
  previewUrl,
  className,
  disabled = false,
  multiple = false,
  maxSize = 10,
  fileType = "any",
}: FileUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [dragOver, setDragOver] = useState(false);
  const [error, setError] = useState<string>("");

  const handleFileSelect = (file: File) => {
    setError("");
    
    // Check file size
    const fileSizeMB = file.size / (1024 * 1024);
    if (fileSizeMB > maxSize) {
      setError(`File size must be less than ${maxSize}MB`);
      return;
    }

    // Check file type
    if (fileType === "image" && !file.type.startsWith("image/")) {
      setError("Please select an image file");
      return;
    }
    
    if (fileType === "video" && !file.type.startsWith("video/")) {
      setError("Please select a video file");
      return;
    }

    onFileSelect(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    if (disabled) return;
    
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(true);
  };

  const handleDragLeave = () => {
    setDragOver(false);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      handleFileSelect(files[0]);
    }
  };

  const getFileTypeIcon = () => {
    switch (fileType) {
      case "image":
        return <ImageIcon className="w-8 h-8" />;
      case "video":
        return <Video className="w-8 h-8" />;
      default:
        return <Upload className="w-8 h-8" />;
    }
  };

  return (
    <div className={cn("space-y-2", className)}>
      <Label>{label}</Label>
      
      {previewUrl ? (
        <div className="relative">
          {fileType === "image" ? (
            <img
              src={previewUrl}
              alt="Preview"
              className="w-32 h-32 object-cover rounded-lg border"
            />
          ) : fileType === "video" ? (
            <video
              src={previewUrl}
              controls
              className="w-64 h-32 object-cover rounded-lg border"
            />
          ) : (
            <div className="w-32 h-32 bg-gray-100 dark:bg-gray-800 rounded-lg border flex items-center justify-center">
              <span className="text-sm text-gray-500">File uploaded</span>
            </div>
          )}
          {onRemove && (
            <Button
              type="button"
              size="sm"
              variant="destructive"
              className="absolute -top-2 -right-2 w-6 h-6 rounded-full p-0"
              onClick={onRemove}
            >
              <X className="w-3 h-3" />
            </Button>
          )}
        </div>
      ) : (
        <div
          className={cn(
            "border-2 border-dashed rounded-lg p-6 text-center transition-colors cursor-pointer",
            dragOver
              ? "border-bjj-red bg-red-50 dark:bg-red-900/10"
              : "border-gray-300 dark:border-gray-700 hover:border-gray-400 dark:hover:border-gray-600",
            disabled && "opacity-50 cursor-not-allowed"
          )}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onClick={() => !disabled && fileInputRef.current?.click()}
        >
          <div className="flex flex-col items-center space-y-2">
            {getFileTypeIcon()}
            <p className="text-sm font-medium">
              Click to upload or drag and drop
            </p>
            <p className="text-xs text-gray-500">
              {fileType === "image" && "PNG, JPG, GIF up to "}
              {fileType === "video" && "MP4, MOV, AVI up to "}
              {fileType === "any" && "Files up to "}
              {maxSize}MB
            </p>
          </div>
        </div>
      )}
      
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
      
      <input
        ref={fileInputRef}
        type="file"
        accept={accept}
        multiple={multiple}
        onChange={handleInputChange}
        className="hidden"
        disabled={disabled}
      />
    </div>
  );
}
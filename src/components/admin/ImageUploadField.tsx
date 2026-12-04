"use client";

import { useRef, useState, type ChangeEvent, type DragEvent } from "react";

interface ImageUploadFieldProps {
  label: string;
  name: string;
  uploadEndpoint: string;
  defaultValue?: string;
  value?: string;
  onChange?: (url: string) => void;
}

const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ACCEPTED_TYPES = new Set(["image/jpeg", "image/png", "image/webp"]);

export function ImageUploadField({
  label,
  name,
  uploadEndpoint,
  defaultValue = "",
  value,
  onChange,
}: ImageUploadFieldProps) {
  const [localValue, setLocalValue] = useState(defaultValue);
  const [status, setStatus] = useState("");
  const [dragging, setDragging] = useState(false);
  const [previewFailed, setPreviewFailed] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);
  const imageUrl = value ?? localValue;

  function updateUrl(url: string) {
    if (onChange) onChange(url);
    else setLocalValue(url);
    setPreviewFailed(false);
    setStatus("");
  }

  async function upload(file: File) {
    if (!ACCEPTED_TYPES.has(file.type)) {
      setStatus("Choose a JPG, PNG, or WebP image.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setStatus("Choose an image smaller than 5MB.");
      return;
    }

    setUploading(true);
    setStatus("Uploading image…");
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(uploadEndpoint, { method: "POST", body: formData });
      const result = await response.json().catch(() => ({} as { url?: string; error?: string }));
      if (!response.ok || !result.url) {
        setStatus(result.error ?? "Image upload failed. Please try again.");
        return;
      }

      updateUrl(result.url);
      setStatus("Image ready");
    } catch {
      setStatus("Image upload failed. Check your connection and try again.");
    } finally {
      setUploading(false);
      if (fileInput.current) fileInput.current.value = "";
    }
  }

  function handleFileChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (file) void upload(file);
  }

  function handleDrop(event: DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) void upload(file);
  }

  return (
    <div className="grid gap-2 md:col-span-2">
      <span className="text-xs font-bold text-brand-dark">{label}</span>
      <label
        htmlFor={`${name}-file`}
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`grid cursor-pointer place-items-center gap-1 rounded-xl border-2 border-dashed px-4 py-6 text-center transition-colors ${
          dragging ? "border-teal-brand bg-teal-subtle" : "border-cream-border bg-cream-surface hover:border-teal-brand"
        } ${uploading ? "pointer-events-none opacity-60" : ""}`}
      >
        <input
          ref={fileInput}
          id={`${name}-file`}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={handleFileChange}
          disabled={uploading}
          className="sr-only"
        />
        <span className="text-sm font-bold text-brand-dark">
          {uploading ? "Uploading…" : "Drop an image here or click to choose"}
        </span>
        <span className="text-xs font-normal text-brand-muted">JPG, PNG, or WebP · up to 5MB</span>
      </label>
      <input
        type="hidden"
        name={name}
        value={imageUrl}
        readOnly
      />
      <input
        type="url"
        value={imageUrl.startsWith("data:") ? "" : imageUrl}
        onChange={(event) => updateUrl(event.target.value)}
        placeholder="Or paste an image URL"
        aria-label={`${label} URL`}
        className="rounded-xl border border-cream-border bg-white px-4 py-3 text-sm font-normal"
      />
      {imageUrl && !previewFailed ? (
        <img
          key={imageUrl}
          src={imageUrl}
          alt={`${label} preview`}
          onError={() => setPreviewFailed(true)}
          className="h-28 w-36 rounded-xl border border-cream-border bg-white object-contain p-1"
        />
      ) : imageUrl ? (
        <p className="text-xs text-coral-dark">Preview could not load. Check the image URL.</p>
      ) : null}
      {status ? <span role="status" aria-live="polite" className="text-xs font-normal text-brand-muted">{status}</span> : null}
    </div>
  );
}

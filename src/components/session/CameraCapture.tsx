"use client";

import React from "react";

interface CameraCaptureProps {
  onCapture: (base64: string, mimeType: string) => void;
  inputRef: React.RefObject<HTMLInputElement | null>;
}

export default function CameraCapture({
  onCapture,
  inputRef,
}: CameraCaptureProps) {
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result;
      if (typeof result !== "string") return;

      // result is a data URL: "data:<mimeType>;base64,<data>"
      const [header, base64] = result.split(",");
      const mimeType = header.split(":")[1].split(";")[0];

      onCapture(base64, mimeType);
    };
    reader.readAsDataURL(file);

    // Reset so the same file can be re-selected if needed
    e.target.value = "";
  }

  return (
    <input
      ref={inputRef}
      type="file"
      accept="image/*"
      capture="environment"
      onChange={handleChange}
      className="hidden"
      aria-hidden="true"
    />
  );
}

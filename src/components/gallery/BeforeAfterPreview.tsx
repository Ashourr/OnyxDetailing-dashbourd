"use client";

import { useState, useRef, type PointerEvent } from "react";
import { MoveHorizontal } from "lucide-react";

interface BeforeAfterPreviewProps {
  beforeImage: string;
  afterImage: string;
  beforeLabel: string;
  afterLabel: string;
  alt: string;
  heightClass?: string;
}

export default function BeforeAfterPreview({
  beforeImage,
  afterImage,
  beforeLabel,
  afterLabel,
  alt,
  heightClass = "aspect-[16/10]",
}: BeforeAfterPreviewProps) {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, Math.round(pct))));
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const handlePointerUp = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      ref={containerRef}
      dir="ltr"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className={`relative ${heightClass} w-full rounded-2xl overflow-hidden border border-onyx-border bg-onyx-elevated select-none touch-none cursor-ew-resize`}
    >
      {/* After Image (Full Background) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={afterImage}
        alt={`${alt} - ${afterLabel}`}
        draggable={false}
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
      />

      {/* Before Image (Clipped Left Side) */}
      <div
        className="absolute inset-0 overflow-hidden pointer-events-none"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={beforeImage}
          alt={`${alt} - ${beforeLabel}`}
          draggable={false}
          className="absolute inset-0 w-full h-full object-cover"
        />
      </div>

      {/* Divider Line + Handle */}
      <div
        className="pointer-events-none absolute top-0 bottom-0 w-0.5 bg-white/90 shadow-[0_0_12px_rgba(0,0,0,0.65)]"
        style={{ left: `${position}%` }}
      >
        <span className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-onyx-primary text-onyx-primary-text shadow-lg border-2 border-white flex items-center justify-center">
          <MoveHorizontal className="w-4 h-4" />
        </span>
      </div>

      {/* Labels */}
      <span className="pointer-events-none absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-black/65 text-white border border-white/15 backdrop-blur-md">
        {beforeLabel}
      </span>
      <span className="pointer-events-none absolute top-3 right-3 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-onyx-primary/90 text-onyx-primary-text border border-white/15 backdrop-blur-md">
        {afterLabel}
      </span>
    </div>
  );
}

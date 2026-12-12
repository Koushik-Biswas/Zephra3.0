"use client";

import { useRef, useState, type ReactNode } from "react";
import { Rotate3d } from "lucide-react";
import { addDrag, setDragging, type SceneMode } from "@/lib/sceneState";
import { track } from "@/lib/track";

/**
 * Marks where a 3D object sits and makes it grabbable: drag to spin,
 * release to throw with inertia. Decorative, so it stays out of the a11y tree.
 * Inert until the WebGL scene is live (html.webgl).
 */
export function SceneAnchor({ mode, className = "", children }: { mode: SceneMode; className?: string; children?: ReactNode }) {
  const last = useRef<{ x: number; y: number } | null>(null);
  const [used, setUsed] = useState(false);

  const live = () => document.documentElement.classList.contains("webgl");

  return (
    <div
      data-anchor={mode}
      aria-hidden
      className={`scene-anchor relative touch-pan-y select-none ${className}`}
      onPointerDown={(e) => {
        if (!live() || e.button !== 0) return;
        e.currentTarget.setPointerCapture(e.pointerId);
        last.current = { x: e.clientX, y: e.clientY };
        setDragging(mode);
      }}
      onPointerMove={(e) => {
        if (!last.current) return;
        addDrag(mode, e.clientX - last.current.x, e.clientY - last.current.y);
        last.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerUp={() => {
        if (!last.current) return;
        last.current = null;
        setDragging(null);
        if (!used) {
          setUsed(true);
          track("object_drag", { object: mode });
        }
      }}
      onPointerCancel={() => {
        last.current = null;
        setDragging(null);
      }}
    >
      {children}
      <span
        className={`drag-hint pointer-events-none absolute bottom-[4%] left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full border border-current/20 backdrop-blur-sm transition-opacity duration-700 ${
          used ? "!opacity-0" : ""
        }`}
      >
        <Rotate3d className="size-4 opacity-70" />
      </span>
    </div>
  );
}

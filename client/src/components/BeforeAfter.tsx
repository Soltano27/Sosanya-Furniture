/**
 * SOSANYA STYLE REMINDER — Transformation is a first-class product line.
 * The reveal interaction must make proof easy to see and easy to control.
 */

import { useRef, useState } from "react";
import { GripVertical } from "lucide-react";
import { assets } from "@/lib/site-data";

type BeforeAfterProps = { compact?: boolean };

export function BeforeAfter({ compact = false }: BeforeAfterProps) {
  const [split, setSplit] = useState(50);
  const frameRef = useRef<HTMLDivElement>(null);

  const setFromEvent = (clientX: number) => {
    const rect = frameRef.current?.getBoundingClientRect();
    if (!rect) return;
    setSplit(Math.min(94, Math.max(6, ((clientX - rect.left) / rect.width) * 100)));
  };

  return (
    <div className={`before-after ${compact ? "before-after--compact" : ""}`} ref={frameRef} onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setFromEvent(e.clientX); }} onPointerMove={(e) => e.currentTarget.hasPointerCapture(e.pointerId) && setFromEvent(e.clientX)}>
      <img className="before-after__after" src={assets.sofaAfter} alt="Restored black L-shaped sofa after Sosanya Upholsteries renewal" />
      <div className="before-after__before-wrap" style={{ width: `${split}%` }}>
        <img className="before-after__before" src={assets.sofaBefore} alt="Worn black L-shaped sofa before reupholstery" />
      </div>
      <span className="before-after__label before-after__label--before">Before</span>
      <span className="before-after__label before-after__label--after">After</span>
      <button className="before-after__handle" style={{ left: `${split}%` }} aria-label="Drag to compare before and after" aria-valuemin={6} aria-valuemax={94} aria-valuenow={Math.round(split)} role="slider" onKeyDown={(e) => { if (e.key === "ArrowLeft") setSplit(Math.max(6, split - 5)); if (e.key === "ArrowRight") setSplit(Math.min(94, split + 5)); }}>
        <GripVertical size={18} />
      </button>
    </div>
  );
}

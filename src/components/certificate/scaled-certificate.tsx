"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Scales a fixed-width (1180px) certificate to fit its parent fluidly.
 * The scaled stage is absolutely positioned inside an overflow-clipped,
 * height-measured box so its unscaled layout width can never cause page
 * horizontal overflow on small screens.
 */
export function ScaledCertificate({ children, designWidth = 1180 }: { children: ReactNode; designWidth?: number }) {
  const outerRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [scale, setScale] = useState(1);
  const [height, setHeight] = useState<number | undefined>(undefined);

  useLayoutEffect(() => {
    const outer = outerRef.current;
    const inner = innerRef.current;
    if (!outer || !inner) return;

    const update = () => {
      const w = outer.clientWidth;
      if (w === 0) return;
      const s = Math.min(1, w / designWidth);
      setScale(s);
      setHeight(inner.offsetHeight * s);
    };

    update();
    const ro = new ResizeObserver(update);
    ro.observe(outer);
    ro.observe(inner);
    if (typeof document !== "undefined" && "fonts" in document) {
      document.fonts.ready.then(() => update()).catch(() => undefined);
    }
    window.addEventListener("resize", update);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", update);
    };
  }, [designWidth]);

  return (
    <div ref={outerRef} className="relative w-full overflow-hidden" style={{ height }}>
      <div
        ref={innerRef}
        className="absolute left-0 top-0 will-change-transform"
        style={{ width: designWidth, transform: `scale(${scale})`, transformOrigin: "top left" }}
      >
        {children}
      </div>
    </div>
  );
}

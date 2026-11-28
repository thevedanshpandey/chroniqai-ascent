import { useEffect, useRef, useState } from "react";
import {
  mountScenes3DBlackHole,
  probeScenes3DWebGL,
  type Scenes3DBlackHoleHandle,
} from "./scenes3d/Scenes3DBlackHoleEngine";

interface GravityPersistentBlackHoleProps {
  scrollProgressRef: React.MutableRefObject<number>;
  mouseOffsetRef?: React.MutableRefObject<{ x: number; y: number }>;
  viewportTriggerRef: React.RefObject<HTMLElement | null>;
}

export function GravityPersistentBlackHole({
  scrollProgressRef,
  mouseOffsetRef,
  viewportTriggerRef,
}: GravityPersistentBlackHoleProps) {
  const mountRef = useRef<HTMLDivElement | null>(null);
  const engineRef = useRef<Scenes3DBlackHoleHandle | null>(null);
  const [useFallbackImage, setUseFallbackImage] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setUseFallbackImage(true);
      return;
    }

    const mountEl = mountRef.current;
    if (!mountEl) return;

    const probe = probeScenes3DWebGL();
    if (!probe.supported) {
      setUseFallbackImage(true);
      return;
    }

    const handle = mountScenes3DBlackHole(mountEl, probe.isSoftwareGl);
    if (!handle) {
      setUseFallbackImage(true);
      return;
    }
    engineRef.current = handle;

    let rafSync = 0;
    let disposed = false;
    const syncUniforms = () => {
      if (disposed) return;
      handle.setScrollProgress(scrollProgressRef?.current ?? 0);
      handle.setMouseOffset(
        mouseOffsetRef?.current?.x ?? 0,
        mouseOffsetRef?.current?.y ?? 0
      );
      rafSync = requestAnimationFrame(syncUniforms);
    };
    rafSync = requestAnimationFrame(syncUniforms);

    const resizeObs = new ResizeObserver(() => {
      handle.resize();
    });
    resizeObs.observe(mountEl);

    const targetEl = viewportTriggerRef.current || mountEl;
    const viewportObs = new IntersectionObserver(
      ([entry]) => {
        handle.setViewportActive(entry.isIntersecting);
      },
      { threshold: 0.01 }
    );
    viewportObs.observe(targetEl);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafSync);
      resizeObs.disconnect();
      viewportObs.disconnect();
      handle.dispose();
      engineRef.current = null;
    };
  }, [scrollProgressRef, mouseOffsetRef, viewportTriggerRef]);

  if (useFallbackImage) {
    return (
      <img
        src="/assets/gravity-black-hole-fallback.png"
        alt="Gravity black hole visual"
        referrerPolicy="no-referrer"
        className="w-full h-full object-contain pointer-events-none select-none"
      />
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D black hole gravitational field"
      className="relative w-full h-full pointer-events-none select-none"
    />
  );
}

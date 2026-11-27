"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

const FINE_POINTER_QUERY = "(hover: hover) and (pointer: fine)";

function subscribeToFinePointer(onChange: () => void) {
  const mediaQuery = window.matchMedia(FINE_POINTER_QUERY);
  mediaQuery.addEventListener("change", onChange);
  return () => mediaQuery.removeEventListener("change", onChange);
}

function getFinePointerSnapshot() {
  return window.matchMedia(FINE_POINTER_QUERY).matches;
}

function getFinePointerServerSnapshot() {
  return false;
}

const springConfig = {
  damping: 25,
  stiffness: 400,
  mass: 0.5,
};

export function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const hasFinePointer = useSyncExternalStore(
    subscribeToFinePointer,
    getFinePointerSnapshot,
    getFinePointerServerSnapshot,
  );
  const enabled = hasFinePointer && prefersReducedMotion !== true;
  const [isVisible, setIsVisible] = useState(false);
  const [isHovering, setIsHovering] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if (!enabled) {
      delete document.documentElement.dataset.customCursor;
      return;
    }

    document.documentElement.dataset.customCursor = "active";

    const handlePointerMove = (event: PointerEvent) => {
      if (event.pointerType === "touch") return;
      mouseX.set(event.clientX);
      mouseY.set(event.clientY);
      setIsVisible((visible) => (visible ? visible : true));
    };

    const handlePointerOver = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      setIsHovering(
        Boolean(
          target.closest(
            "a, button, input, textarea, select, summary, [role='button'], [tabindex]:not([tabindex='-1'])",
          ),
        ),
      );
    };

    const hideCursor = () => {
      setIsVisible(false);
      setIsHovering(false);
    };

    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    document.addEventListener("pointerover", handlePointerOver);
    document.addEventListener("mouseleave", hideCursor);
    window.addEventListener("blur", hideCursor);

    return () => {
      delete document.documentElement.dataset.customCursor;
      window.removeEventListener("pointermove", handlePointerMove);
      document.removeEventListener("pointerover", handlePointerOver);
      document.removeEventListener("mouseleave", hideCursor);
      window.removeEventListener("blur", hideCursor);
    };
  }, [enabled, mouseX, mouseY]);

  if (!enabled || prefersReducedMotion) return null;

  return (
    <>
      <motion.div
        className="custom-cursor-ring pointer-events-none fixed left-0 top-0 z-[9999] -translate-x-1/2 -translate-y-1/2 rounded-full border border-cyan-400"
        style={{ x: smoothX, y: smoothY }}
        animate={{
          width: isHovering ? 64 : 38,
          height: isHovering ? 64 : 38,
          opacity: isVisible ? 1 : 0,
          borderColor: isHovering
            ? "rgba(34, 211, 238, 0.9)"
            : "rgba(34, 211, 238, 0.65)",
        }}
        transition={{
          width: { duration: 0.25 },
          height: { duration: 0.25 },
          opacity: { duration: 0.2 },
          borderColor: { duration: 0.2 },
        }}
        aria-hidden="true"
      />
      <motion.div
        className="custom-cursor-dot pointer-events-none fixed left-0 top-0 z-[10000] h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400"
        style={{ x: mouseX, y: mouseY }}
        animate={{ scale: isHovering ? 0 : 1, opacity: isVisible ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        aria-hidden="true"
      />
    </>
  );
}

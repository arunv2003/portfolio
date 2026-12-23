import React, { useEffect, useRef } from "react";
import "./CursorEffects.scss";

const BURST_COLORS = [
  "#ef4444",
  "#3b82f6",
  "#10b981",
  "#f59e0b",
  "#ec4899",
  "#8b5cf6",
  "#06b6d4"
];

export default function CursorEffects() {
  const dotRef = useRef(null);
  const burstLayerRef = useRef(null);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const reducedMotion =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer =
      window.matchMedia && window.matchMedia("(pointer: fine)").matches;

    if (reducedMotion) return;

    const dot = dotRef.current;
    const layer = burstLayerRef.current;
    if (!layer) return;

    let targetX = -100;
    let targetY = -100;
    let currentX = -100;
    let currentY = -100;
    let rafId = null;
    let isVisible = false;

    const renderLoop = () => {
      if (dot) {
        currentX += (targetX - currentX) * 0.25;
        currentY += (targetY - currentY) * 0.25;
        dot.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      }
      rafId = window.requestAnimationFrame(renderLoop);
    };

    const handleMouseMove = e => {
      if (!dot) return;
      targetX = e.clientX;
      targetY = e.clientY;
      if (!isVisible) {
        currentX = targetX;
        currentY = targetY;
        dot.style.opacity = "1";
        isVisible = true;
      }
    };

    const handleMouseLeave = () => {
      if (!dot) return;
      dot.style.opacity = "0";
      isVisible = false;
    };

    const spawnBurst = (clientX, clientY) => {
      const particleCount = 14;
      for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement("span");
        particle.className = "cursor-burst-dot";

        const angle = (Math.PI * 2 * i) / particleCount + (Math.random() - 0.5) * 0.35;
        const distance = 34 + Math.random() * 42;
        const dx = Math.cos(angle) * distance;
        const dy = Math.sin(angle) * distance;
        const size = 9 + Math.random() * 7;
        const color = BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)];

        particle.style.left = `${clientX}px`;
        particle.style.top = `${clientY}px`;
        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.backgroundColor = color;
        particle.style.setProperty("--dx", `${dx}px`);
        particle.style.setProperty("--dy", `${dy}px`);

        layer.appendChild(particle);
        window.setTimeout(() => {
          if (particle.parentNode) {
            particle.parentNode.removeChild(particle);
          }
        }, 620);
      }
    };

    const handlePointerDown = e => {
      spawnBurst(e.clientX, e.clientY);
    };

    if (finePointer && dot) {
      rafId = window.requestAnimationFrame(renderLoop);
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("mouseleave", handleMouseLeave);
    }
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("pointerdown", handlePointerDown);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-follow-dot" aria-hidden="true" />
      <div ref={burstLayerRef} className="cursor-burst-layer" aria-hidden="true" />
    </>
  );
}

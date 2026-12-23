import React, { useEffect, useRef } from "react";
import "./Top.scss";

export default function Top() {
  const btnRef = useRef(null);

  useEffect(() => {
    let ticking = false;

    const updateVisibility = () => {
      ticking = false;
      if (!btnRef.current) return;
      const shouldShow = window.scrollY > 120;
      btnRef.current.style.visibility = shouldShow ? "visible" : "hidden";
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateVisibility);
      }
    };

    updateVisibility();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function TopEvent() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      ref={btnRef}
      type="button"
      onClick={TopEvent}
      id="topButton"
      title="Go to top"
      aria-label="Scroll to top"
    >
      <i className="fas fa-hand-point-up" aria-hidden="true"></i>
    </button>
  );
}

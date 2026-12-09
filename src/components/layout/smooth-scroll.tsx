"use client";

import { ReactLenis } from "lenis/react";
import "lenis/dist/lenis.css";

/** Lenis smooth scrolling for wheel/trackpad and in-page anchor links. */
export function SmoothScroll() {
  return (
    <ReactLenis
      root
      options={{
        lerp: 0.11,
        autoRaf: true,
        // Sections declare scroll-margin-top, which Lenis honours for anchor links.
        anchors: true,
        respectReducedMotion: true,
      }}
    />
  );
}

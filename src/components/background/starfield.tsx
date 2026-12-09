"use client";

import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  r: number;
  alpha: number;
  speed: number;
  phase: number;
  vx: number;
  vy: number;
};

/** Canvas starfield with gentle twinkle and drift. Static when motion is reduced. */
export function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let width = 0;
    let height = 0;
    let stars: Star[] = [];
    let frame = 0;
    let color = "255 255 255";
    let alphaScale = 1;

    const readColors = () => {
      const styles = getComputedStyle(document.documentElement);
      color = styles.getPropertyValue("--star").trim() || "255 255 255";
      alphaScale = Number.parseFloat(styles.getPropertyValue("--star-alpha")) || 1;
    };

    const createStar = (): Star => {
      const big = Math.random() < 0.07;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: big ? 1.2 + Math.random() * 1.1 : 0.35 + Math.random() * 0.8,
        alpha: 0.25 + Math.random() * 0.65,
        speed: 0.4 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        vx: (Math.random() - 0.5) * 0.04,
        vy: -(0.015 + Math.random() * 0.06),
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(240, Math.round((width * height) / 7500));
      stars = Array.from({ length: count }, createStar);
    };

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      const animate = !reduceMotion.matches;
      for (const star of stars) {
        if (animate) {
          star.x += star.vx;
          star.y += star.vy;
          if (star.y < -4) star.y = height + 4;
          if (star.x < -4) star.x = width + 4;
          if (star.x > width + 4) star.x = -4;
        }
        const twinkle = animate ? 0.55 + 0.45 * Math.sin(time * 0.001 * star.speed + star.phase) : 0.8;
        ctx.fillStyle = `rgb(${color} / ${(star.alpha * twinkle * alphaScale).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    // Small screens render at ~30 fps to save battery; larger screens at full rate.
    let lastDraw = 0;
    const loop = (time: number) => {
      const minFrameGap = width < 768 ? 32 : 0;
      if (time - lastDraw >= minFrameGap) {
        draw(time);
        lastDraw = time;
      }
      frame = window.requestAnimationFrame(loop);
    };

    const start = () => {
      window.cancelAnimationFrame(frame);
      if (reduceMotion.matches || document.hidden) {
        draw(0);
        return;
      }
      frame = window.requestAnimationFrame(loop);
    };

    // Wait until the browser is idle so the starfield never competes with hydration.
    const idleWindow = window as Window & {
      requestIdleCallback?: Window["requestIdleCallback"];
      cancelIdleCallback?: Window["cancelIdleCallback"];
    };
    let idleHandle: number | undefined;
    let timeoutHandle: number | undefined;
    const boot = () => {
      readColors();
      resize();
      start();
    };
    if (idleWindow.requestIdleCallback) {
      idleHandle = idleWindow.requestIdleCallback(boot, { timeout: 1500 });
    } else {
      timeoutHandle = window.setTimeout(boot, 600);
    }

    let resizeTimer: number | undefined;
    const onResize = () => {
      window.clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        resize();
        start();
      }, 150);
    };

    const themeObserver = new MutationObserver(() => {
      readColors();
      if (reduceMotion.matches) draw(0);
    });
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });

    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", start);
    reduceMotion.addEventListener("change", start);

    return () => {
      if (idleHandle !== undefined) idleWindow.cancelIdleCallback?.(idleHandle);
      window.clearTimeout(timeoutHandle);
      window.cancelAnimationFrame(frame);
      window.clearTimeout(resizeTimer);
      themeObserver.disconnect();
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", start);
      reduceMotion.removeEventListener("change", start);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full animate-fade-in" />;
}

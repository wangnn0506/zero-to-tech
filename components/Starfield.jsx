"use client";

import { useEffect, useRef } from "react";

const colors = ["#528920", "#82be36", "#a3d955"];

function createStar() {
  const angle = Math.random() * Math.PI * 2;
  const speed = 16 + Math.random() * 18;
  return {
    x: Math.random(),
    y: Math.random(),
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: 0.9 + Math.random() ** 2 * 2.1,
    color: colors[Math.floor(Math.random() * colors.length)],
    phase: Math.random() * Math.PI * 2,
  };
}

export default function Starfield() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext("2d");
    if (!context) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const stars = [];
    let width, height, frame, lastTime;
    let elapsed = 0;

    function resize() {
      width = Math.max(1, canvas.clientWidth);
      height = Math.max(1, canvas.clientHeight);
      const ratio = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.round(width * ratio);
      canvas.height = Math.round(height * ratio);
      context.setTransform(canvas.width / width, 0, 0, canvas.height / height, 0, 0);

      const count = Math.min(160, Math.max(30, Math.round(width * height / 10500)));
      while (stars.length < count) stars.push(createStar());
      stars.length = count;
    }

    function draw(time) {
      const seconds = Math.min((time - (lastTime ?? time)) / 1000, 0.1);
      const step = reducedMotion.matches ? seconds * 0.25 : seconds;
      elapsed += step;
      lastTime = time;
      context.clearRect(0, 0, width, height);

      // Wrap just outside the viewport so circles leave one edge before reappearing.
      const spanX = width + 8;
      const spanY = height + 8;
      for (const star of stars) {
        star.x = (star.x + star.vx * step / spanX + 1) % 1;
        star.y = (star.y + star.vy * step / spanY + 1) % 1;
        context.globalAlpha = 0.69 + 0.13 * Math.sin(elapsed * 0.8 + star.phase);
        context.fillStyle = star.color;
        context.beginPath();
        context.arc(star.x * spanX - 4, star.y * spanY - 4, star.radius, 0, Math.PI * 2);
        context.fill();
      }
      frame = requestAnimationFrame(draw);
    }

    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(canvas);
    frame = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="starfield" aria-hidden="true" />;
}

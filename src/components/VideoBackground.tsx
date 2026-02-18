"use client";

import { useEffect, useRef } from "react";

export default function VideoBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId: number;
    let w = 0;
    let h = 0;

    const particles: {
      x: number;
      y: number;
      vx: number;
      vy: number;
      r: number;
      alpha: number;
      phase: number;
    }[] = [];

    const PARTICLE_COUNT = 120;

    function resize() {
      w = canvas!.width = window.innerWidth;
      h = canvas!.height = window.innerHeight;
    }

    function initParticles() {
      particles.length = 0;
      for (let i = 0; i < PARTICLE_COUNT; i++) {
        particles.push({
          x: Math.random() * w,
          y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.4,
          vy: (Math.random() - 0.5) * 0.2,
          r: Math.random() * 2.5 + 0.8,
          alpha: Math.random() * 0.5 + 0.15,
          phase: Math.random() * Math.PI * 2,
        });
      }
    }

    let time = 0;

    function draw() {
      if (!ctx) return;
      time += 0.004;

      ctx.clearRect(0, 0, w, h);

      // Large slow-moving warm blobs
      for (let i = 0; i < 4; i++) {
        const yOffset = Math.sin(time * 0.4 + i * 1.8) * h * 0.2;
        const xOffset = Math.cos(time * 0.3 + i * 2.3) * w * 0.15;
        const cx = w * (0.15 + i * 0.25) + xOffset;
        const cy = h * (0.3 + (i % 2) * 0.4) + yOffset;

        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, w * 0.35);
        gradient.addColorStop(0, "rgba(232, 115, 42, 0.12)");
        gradient.addColorStop(0.4, "rgba(232, 115, 42, 0.05)");
        gradient.addColorStop(1, "rgba(10, 10, 10, 0)");

        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, w, h);
      }

      // Drifting particles
      for (const p of particles) {
        p.x += p.vx + Math.sin(time + p.phase) * 0.2;
        p.y += p.vy + Math.cos(time * 0.7 + p.phase) * 0.15;

        if (p.x < -10) p.x = w + 10;
        if (p.x > w + 10) p.x = -10;
        if (p.y < -10) p.y = h + 10;
        if (p.y > h + 10) p.y = -10;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(232, 115, 42, ${p.alpha * 0.6})`;
        ctx.fill();
      }

      // Connecting lines between nearby particles
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 150) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(232, 115, 42, ${0.1 * (1 - dist / 150)})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(draw);
    }

    resize();
    initParticles();
    draw();

    window.addEventListener("resize", () => {
      resize();
      initParticles();
    });

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <div
        className="fixed inset-0 z-0"
        style={{ background: "#080808" }}
      />
      <canvas
        ref={canvasRef}
        className="fixed inset-0 z-[1] pointer-events-none"
        style={{ width: "100vw", height: "100vh" }}
      />
      <div
        className="fixed inset-0 z-[2] pointer-events-none"
        style={{ background: "rgba(10, 10, 10, 0.4)" }}
      />
    </>
  );
}

"use client";

import { useEffect, useRef } from "react";

interface Star {
  xNorm: number;
  yNorm: number;
  spriteIdx: number;
  size: number;
  baseAlpha: number;
  twinkleSpeed: number;
  phase: number;
}

interface ShootingStar {
  x: number;
  y: number;
  vx: number;
  vy: number;
  length: number;
  life: number;
  maxLife: number;
}

const STAR_PALETTES = [
  { core: "#F5F3FF", glow: "rgba(245, 243, 255, 0.42)" },
  { core: "#DDD6FE", glow: "rgba(167, 139, 250, 0.45)" },
  { core: "#BAE6FD", glow: "rgba(56, 189, 248, 0.36)" },
  { core: "#FDE68A", glow: "rgba(253, 230, 138, 0.30)" },
] as const;

function createStarSprites(): HTMLCanvasElement[] {
  return STAR_PALETTES.map((palette) => {
    const offscreen = document.createElement("canvas");
    offscreen.width = 24;
    offscreen.height = 24;
    const octx = offscreen.getContext("2d");
    if (!octx) return offscreen;

    const grad = octx.createRadialGradient(12, 12, 0.5, 12, 12, 11);
    grad.addColorStop(0, palette.core);
    grad.addColorStop(0.22, palette.glow);
    grad.addColorStop(1, "rgba(11, 13, 26, 0)");

    octx.fillStyle = grad;
    octx.beginPath();
    octx.arc(12, 12, 11, 0, Math.PI * 2);
    octx.fill();

    return offscreen;
  });
}

function generateStars(count: number): Star[] {
  const stars: Star[] = [];
  for (let i = 0; i < count; i += 1) {
    // Sesgo sutil hacia la mitad superior del cielo para mantener contraste limpio en contenido
    const yBias = Math.pow(Math.random(), 1.15);
    stars.push({
      xNorm: Math.random(),
      yNorm: yBias * 0.92,
      spriteIdx: i % STAR_PALETTES.length,
      size: 6 + Math.random() * 11,
      baseAlpha: 0.35 + Math.random() * 0.55,
      twinkleSpeed: 0.6 + Math.random() * 1.4,
      phase: Math.random() * Math.PI * 2,
    });
  }
  return stars;
}

/**
 * Cielo estrellado 60fps+ exclusivo para Modo Oscuro.
 * Usa un único Canvas 2D con sprites pre-renderizados en offscreen,
 * DPR limitado a 1.5, ResizeObserver sin layout thrashing y pausa automática
 * cuando el tab está oculto, en Light Mode o con prefers-reduced-motion.
 */
export function StarfieldBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: true });
    if (!ctx) return;

    const sprites = createStarSprites();
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    let stars = generateStars(width < 768 ? 90 : 155);
    let shootingStar: ShootingStar | null = null;
    let nextShootAt = performance.now() + 5000 + Math.random() * 6000;

    let rafId = 0;
    let isDark = document.documentElement.classList.contains("dark");
    let isVisible = !document.hidden;
    let isIntersecting = true;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const syncSize = (nextW: number, nextH: number) => {
      width = Math.max(1, Math.floor(nextW));
      height = Math.max(1, Math.floor(nextH));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize(window.innerWidth, window.innerHeight);

    const drawFrame = (now: number, staticOnly = false) => {
      ctx.clearRect(0, 0, width, height);
      const t = staticOnly ? 0 : now * 0.001;

      for (let i = 0; i < stars.length; i += 1) {
        const star = stars[i]!;
        const twinkle = staticOnly
          ? 1
          : 0.62 + 0.38 * Math.sin(t * star.twinkleSpeed + star.phase);
        ctx.globalAlpha = star.baseAlpha * twinkle;
        const sprite = sprites[star.spriteIdx]!;
        const half = star.size * 0.5;
        ctx.drawImage(
          sprite,
          star.xNorm * width - half,
          star.yNorm * height - half,
          star.size,
          star.size
        );
      }

      if (!staticOnly && width >= 640) {
        if (!shootingStar && now >= nextShootAt) {
          shootingStar = {
            x: width * (0.2 + Math.random() * 0.6),
            y: height * (0.06 + Math.random() * 0.25),
            vx: 420 + Math.random() * 180,
            vy: 150 + Math.random() * 90,
            length: 75 + Math.random() * 45,
            life: 0,
            maxLife: 0.72,
          };
          nextShootAt = now + 8500 + Math.random() * 8000;
        }

        if (shootingStar) {
          const dt = 0.016;
          shootingStar.life += dt;
          shootingStar.x += shootingStar.vx * dt;
          shootingStar.y += shootingStar.vy * dt;

          const progress = shootingStar.life / shootingStar.maxLife;
          if (progress >= 1) {
            shootingStar = null;
          } else {
            const alpha = Math.sin(progress * Math.PI) * 0.75;
            const norm = Math.hypot(shootingStar.vx, shootingStar.vy) || 1;
            const tailX =
              shootingStar.x - (shootingStar.vx / norm) * shootingStar.length;
            const tailY =
              shootingStar.y - (shootingStar.vy / norm) * shootingStar.length;

            const grad = ctx.createLinearGradient(
              tailX,
              tailY,
              shootingStar.x,
              shootingStar.y
            );
            grad.addColorStop(0, "rgba(196, 181, 253, 0)");
            grad.addColorStop(1, `rgba(245, 243, 255, ${alpha.toFixed(3)})`);

            ctx.globalAlpha = 1;
            ctx.strokeStyle = grad;
            ctx.lineWidth = 1.5;
            ctx.lineCap = "round";
            ctx.beginPath();
            ctx.moveTo(tailX, tailY);
            ctx.lineTo(shootingStar.x, shootingStar.y);
            ctx.stroke();
          }
        }
      }

      ctx.globalAlpha = 1;
    };

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const startOrStop = () => {
      stopLoop();
      if (!isDark) {
        ctx.clearRect(0, 0, width, height);
        return;
      }
      if (prefersReducedMotion) {
        drawFrame(performance.now(), true);
        return;
      }
      if (!isVisible || !isIntersecting) return;

      const tick = (now: number) => {
        drawFrame(now, false);
        rafId = requestAnimationFrame(tick);
      };
      rafId = requestAnimationFrame(tick);
    };

    const resizeObserver = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      const prevDesktop = width >= 768;
      syncSize(entry.contentRect.width, entry.contentRect.height);
      const nextDesktop = width >= 768;
      if (prevDesktop !== nextDesktop) {
        stars = generateStars(nextDesktop ? 155 : 90);
      }
      if (isDark && prefersReducedMotion) {
        drawFrame(performance.now(), true);
      }
    });
    resizeObserver.observe(canvas);

    const mutationObserver = new MutationObserver(() => {
      const nextDark = document.documentElement.classList.contains("dark");
      if (nextDark !== isDark) {
        isDark = nextDark;
        startOrStop();
      }
    });
    mutationObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isIntersecting = entries[0]?.isIntersecting ?? true;
        startOrStop();
      },
      { threshold: 0.01 }
    );
    intersectionObserver.observe(canvas);

    const handleVisibility = () => {
      isVisible = !document.hidden;
      startOrStop();
    };
    document.addEventListener("visibilitychange", handleVisibility);

    startOrStop();

    return () => {
      stopLoop();
      resizeObserver.disconnect();
      mutationObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 h-full w-full opacity-0 transition-opacity duration-500 [mask-image:linear-gradient(to_bottom,#000_0%,#000_72%,transparent_100%)] dark:opacity-100 print:hidden"
    />
  );
}

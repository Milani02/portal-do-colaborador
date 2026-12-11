import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

// Três camadas de profundidade: longe (pequena, lenta, apagada) → perto.
const LAYERS = [
  { weight: 0.5, r: [0.6, 1.3], v: [0.25, 0.5], a: 0.35, drift: 0.35 },
  { weight: 0.35, r: [1.3, 2.2], v: [0.5, 0.95], a: 0.6, drift: 0.65 },
  { weight: 0.15, r: [2.2, 3.6], v: [0.95, 1.6], a: 0.85, drift: 1 },
];

const between = ([a, b]) => a + Math.random() * (b - a);

export default function Snowfall() {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    let w = 0, h = 0, raf = 0, t = 0;
    let wind = 0, windTarget = 0, lastX = null;
    let flakes = [];

    const make = (anywhere) => {
      const roll = Math.random();
      const L = roll < LAYERS[0].weight ? LAYERS[0]
        : roll < LAYERS[0].weight + LAYERS[1].weight ? LAYERS[1] : LAYERS[2];
      return {
        x: Math.random() * w,
        y: anywhere ? Math.random() * h : -10,
        r: between(L.r),
        vy: between(L.v),
        a: L.a * (0.7 + Math.random() * 0.3),
        drift: L.drift,
        ph: Math.random() * Math.PI * 2,
        sw: 0.6 + Math.random() * 0.8,
      };
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(170, Math.round((w * h) / 8500));
      flakes = Array.from({ length: count }, () => make(true));
    };

    const tick = () => {
      t += 1;
      wind += (windTarget - wind) * 0.03;
      windTarget *= 0.985;
      ctx.clearRect(0, 0, w, h);
      for (const f of flakes) {
        f.y += f.vy;
        f.x += Math.sin(t * 0.012 * f.sw + f.ph) * 0.4 * f.drift + wind * f.drift;
        if (f.y > h + 8) Object.assign(f, make(false));
        if (f.x > w + 8) f.x = -8;
        else if (f.x < -8) f.x = w + 8;
        ctx.globalAlpha = f.a;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(tick);
    };

    // O vento acompanha a direção do mouse
    const onMove = (e) => {
      if (lastX !== null) windTarget = Math.max(-2.6, Math.min(2.6, (e.clientX - lastX) * 0.09));
      lastX = e.clientX;
    };
    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };

    resize();
    ctx.fillStyle = '#f3f8ff';
    raf = requestAnimationFrame(tick);
    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduce]);

  if (reduce) return null;
  return <canvas ref={ref} className="xm-snow" aria-hidden="true" />;
}

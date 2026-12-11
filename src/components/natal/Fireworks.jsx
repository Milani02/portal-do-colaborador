import { useEffect, useRef } from 'react';
import { useReducedMotion } from 'framer-motion';

const PALETTES = [
  ['#f2c14e', '#fff4cf'],
  ['#ff4d5e', '#ffd1d7'],
  ['#7cc8ff', '#eef5f7'],
  ['#5fd38d', '#f2c14e'],
  ['#ff9f43', '#ff4d5e'],
  ['#ffffff', '#f2c14e'],
];
const G = 0.05;          // gravidade do foguete
const MAX_PARTICLES = 900;
const IGNORE = '.lp-tilt, .xm-tree, a, button, input, label';

// Fogos de artifício em canvas, preenchendo o elemento pai.
// Lança sozinho a cada everyMin–everyMax ms e também onde o usuário clicar no céu.
export default function Fireworks({ everyMin = 1600, everyMax = 3200, skyTop = 0.12, skyBottom = 0.45, salvo = 0 }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) return;
    const canvas = ref.current;
    const host = canvas?.parentElement;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !host) return;

    let w = 0, h = 0, raf = 0, timer = 0;
    const rockets = [];
    const sparks = [];
    const flashes = [];
    const timeouts = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = host.clientWidth;
      h = host.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const launch = (tx, ty) => {
      const x0 = tx ?? w * (0.12 + Math.random() * 0.76);
      const y1 = ty ?? h * (skyTop + Math.random() * (skyBottom - skyTop));
      const x1 = tx ?? x0 + (Math.random() - 0.5) * w * 0.12;
      const y0 = h + 6;
      const vy = -Math.sqrt(2 * G * Math.max(40, y0 - y1));
      const frames = -vy / G;
      rockets.push({ x: x0, y: y0, vx: (x1 - x0) / frames, vy, pal: PALETTES[(Math.random() * PALETTES.length) | 0] });
    };

    const explode = (r) => {
      const ring = Math.random() < 0.3;
      const n = Math.min(70 + ((Math.random() * 50) | 0), MAX_PARTICLES - sparks.length);
      const power = 2.2 + Math.random() * 1.8;
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 + Math.random() * 0.08;
        const s = ring ? power : power * (0.25 + Math.random() * 0.75);
        sparks.push({
          x: r.x, y: r.y,
          vx: Math.cos(a) * s, vy: Math.sin(a) * s,
          life: 1, decay: 0.010 + Math.random() * 0.012,
          c: r.pal[i % 2], crackle: Math.random() < 0.25,
          size: 1.1 + Math.random() * 1.1,
        });
      }
      flashes.push({ x: r.x, y: r.y, life: 1, c: r.pal[0] });
    };

    const tick = () => {
      // Apaga parcialmente o quadro anterior → rastro dos fogos
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(0, 0, w, h);
      ctx.globalCompositeOperation = 'lighter';

      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        const rad = 70 * (1.4 - f.life);
        const g = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, rad);
        g.addColorStop(0, `rgba(255,240,200,${0.22 * f.life})`);
        g.addColorStop(1, 'rgba(255,240,200,0)');
        ctx.fillStyle = g;
        ctx.globalAlpha = 1;
        ctx.fillRect(f.x - rad, f.y - rad, rad * 2, rad * 2);
        f.life -= 0.08;
        if (f.life <= 0) flashes.splice(i, 1);
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.x += r.vx; r.y += r.vy; r.vy += G;
        ctx.globalAlpha = 1;
        ctx.fillStyle = '#fff4cf';
        ctx.beginPath(); ctx.arc(r.x, r.y, 1.8, 0, Math.PI * 2); ctx.fill();
        // fagulhas do foguete subindo
        ctx.globalAlpha = 0.5;
        ctx.fillRect(r.x + (Math.random() - 0.5) * 2, r.y + 4 + Math.random() * 6, 1, 1);
        if (r.vy >= -0.3) { explode(r); rockets.splice(i, 1); }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const p = sparks[i];
        p.vx *= 0.975; p.vy = p.vy * 0.975 + 0.035;
        p.x += p.vx; p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) { sparks.splice(i, 1); continue; }
        ctx.globalAlpha = p.crackle ? p.life * (Math.random() < 0.5 ? 1 : 0.2) : p.life;
        ctx.fillStyle = p.c;
        ctx.beginPath(); ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
      raf = requestAnimationFrame(tick);
    };

    const schedule = () => {
      timer = setTimeout(() => {
        if (!document.hidden) launch();
        schedule();
      }, everyMin + Math.random() * (everyMax - everyMin));
    };

    // Clique no céu (fora do card/árvore) lança um foguete até o ponto
    const onClick = (e) => {
      if (e.target.closest(IGNORE)) return;
      const r = canvas.getBoundingClientRect();
      launch(e.clientX - r.left, e.clientY - r.top);
    };

    const onVisibility = () => {
      cancelAnimationFrame(raf);
      if (!document.hidden) raf = requestAnimationFrame(tick);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    raf = requestAnimationFrame(tick);
    schedule();
    for (let i = 0; i < salvo; i++) timeouts.push(setTimeout(() => launch(), 2900 + i * 260));
    host.addEventListener('click', onClick);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
      timeouts.forEach(clearTimeout);
      ro.disconnect();
      host.removeEventListener('click', onClick);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, [reduce, everyMin, everyMax, skyTop, skyBottom, salvo]);

  if (reduce) return null;
  return <canvas ref={ref} className="xm-fireworks" aria-hidden="true" />;
}

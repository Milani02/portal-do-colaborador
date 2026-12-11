import { useEffect, useRef, useState } from 'react';
import { motion, animate, useMotionValue, useReducedMotion } from 'framer-motion';

const COLORS = ['#ff4d5e', '#f2c14e', '#5fd38d', '#7cc8ff', '#ff9f43'];
const TOP = 4;

// Varal de luzes no topo da página. Reage ao formulário:
// mode 'busy' → luzes correm em sequência; 'error' → piscam em vermelho;
// pulse (contador de teclas) → a próxima lâmpada dá um brilho.
export default function Garland({ mode = 'idle', pulse = 0 }) {
  const ref = useRef(null);
  const [width, setWidth] = useState(() => window.innerWidth);

  useEffect(() => {
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(ref.current);
    return () => ro.disconnect();
  }, []);

  const spans = Math.max(2, Math.round(width / 260));
  const spanW = width / spans;
  const sag = width < 600 ? 22 : 34;
  const perSpan = width < 600 ? 4 : 5;

  let d = `M0 ${TOP}`;
  const bulbs = [];
  for (let s = 0; s < spans; s++) {
    const x0 = s * spanW;
    d += ` Q${x0 + spanW / 2} ${TOP + sag * 2} ${x0 + spanW} ${TOP}`;
    for (let j = 0; j < perSpan; j++) {
      const t = (j + 0.5) / perSpan;
      bulbs.push({ x: x0 + t * spanW, y: TOP + 4 * sag * t * (1 - t) });
    }
  }
  const lit = pulse > 0 ? (pulse - 1) % bulbs.length : -1;

  return (
    <div ref={ref} className={`xg xg--${mode}`} aria-hidden="true">
      <svg className="xg-wire" width={width} height={sag * 2 + 10}>
        <path d={d} />
      </svg>
      {bulbs.map((b, i) => (
        <Bulb key={i} i={i} x={b.x} y={b.y}
          color={COLORS[i % COLORS.length]}
          pulseKey={i === lit ? pulse : null}
        />
      ))}
    </div>
  );
}

function Bulb({ i, x, y, color, pulseKey }) {
  const rot = useMotionValue(0);
  const reduce = useReducedMotion();

  // Pêndulo: dá um "empurrão" de velocidade e deixa a mola amortecer
  const swing = (velocity) => {
    if (reduce) return;
    animate(rot, 0, { type: 'spring', velocity, stiffness: 70, damping: 4 });
  };

  return (
    <motion.div
      className="xg-bulb"
      style={{ left: x, top: y, rotate: rot, '--c': color, '--i': i, '--d': `${((i * 0.37) % 2.6).toFixed(2)}s` }}
      onPointerEnter={(e) => swing((e.movementX >= 0 ? 1 : -1) * 220)}
      onClick={() => swing((i % 2 ? 1 : -1) * 520)}
    >
      <span className="xg-socket" />
      <span className="xg-halo" />
      <span className="xg-glass" />
      {pulseKey !== null && (
        <motion.span key={pulseKey} className="xg-pop"
          initial={{ scale: 0.5, opacity: 0.9 }}
          animate={{ scale: 2.8, opacity: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
        />
      )}
    </motion.div>
  );
}

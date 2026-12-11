import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const SPARK_COLORS = ['#f2c14e', '#fff4c2', '#ff4d5e', '#ffffff', '#7cc8ff'];

// Estouro de estrelinhas a partir do ponto de clique no botão
export function useSparkBurst() {
  const [bursts, setBursts] = useState([]);

  const fire = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const id = Date.now() + Math.random();
    const parts = Array.from({ length: 16 }, (_, i) => {
      const ang = (i / 16) * Math.PI * 2 + Math.random() * 0.4;
      const dist = 36 + Math.random() * 46;
      return {
        dx: Math.cos(ang) * dist,
        dy: Math.sin(ang) * dist - 12,
        c: SPARK_COLORS[i % SPARK_COLORS.length],
        star: i % 3 === 0,
        rot: Math.random() * 180,
      };
    });
    setBursts((b) => [...b, { id, x: e.clientX - r.left, y: e.clientY - r.top, parts }]);
    setTimeout(() => setBursts((b) => b.filter((x) => x.id !== id)), 900);
  };

  const layer = (
    <div className="xm-burst" aria-hidden="true">
      <AnimatePresence>
        {bursts.map((b) => b.parts.map((p, i) => (
          <motion.span key={`${b.id}-${i}`}
            className={p.star ? 'xm-spark xm-spark--star' : 'xm-spark'}
            style={{ left: b.x, top: b.y, color: p.c, background: p.star ? 'none' : p.c }}
            initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotate: 0 }}
            animate={{ x: p.dx, y: p.dy + 18, scale: 0.2, opacity: 0, rotate: p.rot }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >{p.star ? '✦' : null}</motion.span>
        )))}
      </AnimatePresence>
    </div>
  );

  return { fire, layer };
}

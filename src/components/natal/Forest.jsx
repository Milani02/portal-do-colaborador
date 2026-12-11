import { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';

// Pseudo-aleatório determinístico: a floresta é sempre a mesma
const rand = (n) => { const x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); };

function pinesPath(count, seed, hMin, hMax) {
  const step = 640 / count;
  let trees = '', snow = '';
  for (let i = 0; i < count; i++) {
    const x = i * step + rand(seed + i) * step * 0.6;
    const h = hMin + rand(seed + i * 7.3) * (hMax - hMin);
    const w = h * 0.3;
    const top = 170 - h;
    trees += `M${x - w} 170 L${x} ${top} L${x + w} 170 Z `;
    snow += `M${x - w * 0.24} ${top + h * 0.24} L${x} ${top} L${x + w * 0.24} ${top + h * 0.24} Q${x} ${top + h * 0.2} ${x - w * 0.24} ${top + h * 0.24} Z `;
  }
  return { trees, snow };
}

const LAYERS = [
  { ...pinesPath(20, 3, 50, 92), fill: '#0f2f33', snowOp: 0.35, amp: 8 },
  { ...pinesPath(14, 41, 70, 122), fill: '#0a2219', snowOp: 0.55, amp: 16 },
  { ...pinesPath(9, 97, 96, 150), fill: '#05150e', snowOp: 0.8, amp: 28 },
];

export default function Forest() {
  const mx = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 50, damping: 18 });

  useEffect(() => {
    const onMove = (e) => mx.set(e.clientX / window.innerWidth - 0.5);
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, [mx]);

  return (
    <div className="xm-forest" aria-hidden="true">
      {LAYERS.map((L, i) => <ForestLayer key={i} layer={L} sx={sx} />)}
      <div className="xm-ground" />
    </div>
  );
}

function ForestLayer({ layer, sx }) {
  const x = useTransform(sx, [-0.5, 0.5], [layer.amp, -layer.amp]);
  return (
    <motion.svg className="xm-forest-layer" viewBox="0 0 640 170" preserveAspectRatio="xMidYMax slice" style={{ x }}>
      <path d={layer.trees} fill={layer.fill} />
      <path d={layer.snow} fill="#e8f1f4" opacity={layer.snowOp} />
    </motion.svg>
  );
}

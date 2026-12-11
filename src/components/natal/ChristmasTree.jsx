import { motion, useAnimationControls } from 'framer-motion';

const starPath = (cx, cy, R, r) =>
  Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rad = i % 2 ? r : R;
    return `${i ? 'L' : 'M'}${(cx + Math.cos(a) * rad).toFixed(1)} ${(cy + Math.sin(a) * rad).toFixed(1)}`;
  }).join(' ') + 'Z';

// De baixo para cima: a árvore "cresce" na entrada
const TIERS = [
  {
    fill: '#0f3d26',
    d: 'M120 112 L212 228 Q189 240 166 228 Q143 240 120 228 Q97 240 74 228 Q51 240 28 228 Z',
    shade: 'M120 112 L212 228 Q189 240 166 228 Q143 240 120 228 Z',
    edge: 'M212 228 Q189 240 166 228 Q143 240 120 228 Q97 240 74 228 Q51 240 28 228',
  },
  {
    fill: '#145030',
    d: 'M120 66 L194 166 Q170 177 145 166 Q120 177 95 166 Q70 177 46 166 Z',
    shade: 'M120 66 L194 166 Q170 177 145 166 Q132 171 120 170 Z',
    edge: 'M194 166 Q170 177 145 166 Q120 177 95 166 Q70 177 46 166',
  },
  {
    fill: '#1a6339',
    d: 'M120 26 L174 108 Q147 119 120 108 Q93 119 66 108 Z',
    shade: 'M120 26 L174 108 Q147 119 120 108 Z',
    edge: 'M174 108 Q147 119 120 108 Q93 119 66 108',
  },
];

const STRANDS = [
  'M88 84 Q122 100 156 80',
  'M66 140 Q120 162 178 132',
  'M44 202 Q118 230 200 192',
];

const ORNAMENTS = [
  [120, 58, '#ff4d5e'], [100, 90, '#f2c14e'], [142, 90, '#7cc8ff'],
  [82, 146, '#ff4d5e'], [120, 156, '#f2c14e'], [160, 142, '#ff9f43'],
  [64, 208, '#f2c14e'], [100, 218, '#7cc8ff'], [140, 218, '#ff4d5e'],
  [182, 200, '#f2c14e'], [104, 124, '#ff9f43'], [146, 186, '#7cc8ff'],
];

const TWINKLES = [
  [110, 72], [132, 70], [90, 112], [152, 116], [72, 176], [128, 132],
  [170, 168], [56, 220], [118, 196], [196, 214], [90, 186], [150, 104],
];

const STAR = starPath(120, 22, 15, 6.5);

export default function ChristmasTree() {
  const controls = useAnimationControls();
  const jingle = () => controls.start({
    rotate: [0, -2.5, 2.2, -1.4, 0.6, 0],
    transition: { duration: 0.7, ease: 'easeOut' },
  });

  return (
    <div className="xm-tree" onClick={jingle} title="Feliz Natal!">
      <svg viewBox="0 0 240 272" aria-hidden="true">
        <defs>
          <radialGradient id="xm-star-glow">
            <stop offset="0" stopColor="#fff2b8" stopOpacity="0.9" />
            <stop offset="1" stopColor="#f2c14e" stopOpacity="0" />
          </radialGradient>
        </defs>

        <ellipse cx="120" cy="258" rx="116" ry="11" fill="#dfeaf0" opacity="0.92" />

        <motion.g animate={controls} style={{ originX: '120px', originY: '256px' }}>
          <motion.rect x="110" y="226" width="20" height="30" rx="2" fill="#3b2516"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }} />

          {TIERS.map((t, i) => (
            <motion.g key={i}
              initial={{ opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45 + i * 0.22, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <path d={t.d} fill={t.fill} />
              <path d={t.shade} fill="#000" opacity="0.18" />
              <path d={t.edge} fill="none" stroke="#eef5f7" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
            </motion.g>
          ))}

          {STRANDS.map((d, i) => (
            <motion.path key={d} d={d} fill="none" stroke="#f2c14e" strokeWidth="1.6" strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ delay: 1.25 + i * 0.2, duration: 0.8, ease: 'easeInOut' }}
            />
          ))}

          {TWINKLES.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="1.6" fill="#fff4c2" className="xm-twinkle"
              style={{ animationDelay: `${(i * 0.43) % 2.4}s` }} />
          ))}

          {ORNAMENTS.map(([x, y, c], i) => (
            <motion.g key={i}
              style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 1.7 + i * 0.07, type: 'spring', stiffness: 420, damping: 13 }}
            >
              <rect x={x - 1.8} y={y - 8} width="3.6" height="3" rx="0.6" fill="#d9b25a" />
              <circle cx={x} cy={y} r="5.6" fill={c} />
              <circle cx={x - 1.9} cy={y - 1.9} r="1.7" fill="#fff" opacity="0.7" />
            </motion.g>
          ))}

          <motion.g
            style={{ transformBox: 'fill-box', originX: 0.5, originY: 0.5 }}
            initial={{ scale: 0, rotate: -200, opacity: 0 }}
            animate={{ scale: 1, rotate: 0, opacity: 1 }}
            transition={{ delay: 2.4, type: 'spring', stiffness: 160, damping: 11 }}
          >
            <circle cx="120" cy="22" r="30" fill="url(#xm-star-glow)" className="xm-star-glow" />
            <g className="xm-star-rays">
              {Array.from({ length: 8 }, (_, i) => (
                <line key={i} x1="120" y1="0" x2="120" y2="-8" stroke="#ffe9a3" strokeWidth="1.2"
                  strokeLinecap="round" transform={`rotate(${i * 45} 120 22) translate(0 -6)`} />
              ))}
            </g>
            <path d={STAR} fill="#f6c84f" stroke="#fff1bf" strokeWidth="1" strokeLinejoin="round" />
          </motion.g>
        </motion.g>

        <motion.g initial={{ opacity: 0, y: -14 }} animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.7, type: 'spring', stiffness: 260, damping: 15 }}>
          <rect x="58" y="232" width="34" height="24" rx="2" fill="#c8263f" />
          <rect x="73" y="232" width="4" height="24" fill="#f2c14e" />
          <rect x="58" y="242" width="34" height="4" fill="#f2c14e" />
          <ellipse cx="70" cy="230" rx="6" ry="3.4" fill="none" stroke="#f2c14e" strokeWidth="2.4" />
          <ellipse cx="81" cy="230" rx="6" ry="3.4" fill="none" stroke="#f2c14e" strokeWidth="2.4" />

          <rect x="148" y="236" width="28" height="20" rx="2" fill="#2f6f9a" />
          <rect x="160" y="236" width="4" height="20" fill="#eef5f7" />
          <rect x="148" y="244" width="28" height="4" fill="#eef5f7" />

          <rect x="178" y="244" width="18" height="12" rx="1.5" fill="#f2c14e" />
          <rect x="185" y="244" width="3" height="12" fill="#c8263f" />
        </motion.g>
      </svg>
    </div>
  );
}

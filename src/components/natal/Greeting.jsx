import { motion } from 'framer-motion';

const TITLE = 'Feliz Natal';
const SUB = 'e boas festas';

// Pontos de brilho ao redor do letreiro (posições fixas, em %)
const SPARKLES = [
  [4, 18, 0.2], [96, 12, 1.1], [14, 88, 1.8], [88, 82, 0.7],
  [50, -6, 1.4], [30, 4, 2.3], [72, 0, 0.5],
];

function Holly() {
  return (
    <svg className="xm-holly" viewBox="0 0 56 28" aria-hidden="true">
      <path d="M28 16 C20 6 10 4 2 8 C6 10 6 14 4 16 C8 15 10 18 10 21 C14 18 18 19 20 22 C22 18 26 18 28 16 Z" fill="#1f7a45" />
      <path d="M28 16 C36 6 46 4 54 8 C50 10 50 14 52 16 C48 15 46 18 46 21 C42 18 38 19 36 22 C34 18 30 18 28 16 Z" fill="#17643a" />
      <path d="M28 16 C21 10 13 8 6 9" stroke="#0e4a2a" strokeWidth="0.8" fill="none" />
      <path d="M28 16 C35 10 43 8 50 9" stroke="#0e4a2a" strokeWidth="0.8" fill="none" />
      <circle cx="24" cy="17" r="4" fill="#d42a43" />
      <circle cx="32" cy="17" r="4" fill="#c8263f" />
      <circle cx="28" cy="12" r="4" fill="#e0354f" />
      <circle cx="26.6" cy="10.6" r="1.2" fill="#fff" opacity="0.6" />
      <circle cx="22.6" cy="15.6" r="1" fill="#fff" opacity="0.5" />
    </svg>
  );
}

export default function Greeting() {
  return (
    <div className="xm-greet" role="heading" aria-level="2" aria-label={`${TITLE} ${SUB}`}>
      <motion.div className="xm-greet-orn" aria-hidden="true"
        initial={{ opacity: 0, scaleX: 0.3 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.3, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
      >
        <span className="xm-greet-rule" />
        <Holly />
        <span className="xm-greet-rule" />
      </motion.div>

      <div className="xm-greet-title" aria-hidden="true">
        {/* Letra cursiva: revela da esquerda p/ direita, como se fosse escrita à pena */}
        <motion.span className="xm-greet-ink"
          initial={{ clipPath: 'inset(-20% 100% -20% 0)', opacity: 0.4 }}
          animate={{ clipPath: 'inset(-20% -5% -20% 0)', opacity: 1 }}
          transition={{ delay: 0.55, duration: 1.7, ease: [0.45, 0, 0.2, 1] }}
        >
          {TITLE}
        </motion.span>
        {SPARKLES.map(([x, y, d], i) => (
          <span key={i} className="xm-greet-spark"
            style={{ left: `${x}%`, top: `${y}%`, animationDelay: `${d + 1.4}s` }}>✦</span>
        ))}
      </div>

      <motion.div className="xm-greet-sub" aria-hidden="true"
        initial={{ opacity: 0, letterSpacing: '0.05em' }}
        animate={{ opacity: 1, letterSpacing: '0.42em' }}
        transition={{ delay: 1.45, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
      >
        {SUB}
      </motion.div>
    </div>
  );
}

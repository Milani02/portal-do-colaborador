import { motion } from 'framer-motion';

export function SnowCap() {
  return (
    <svg className="xm-snowcap" viewBox="0 0 400 30" preserveAspectRatio="none" aria-hidden="true">
      <path d="M6 18 Q6 6 28 6 L372 6 Q394 6 394 18 Q384 15 376 19 Q370 29 364 19 Q334 14 304 18
               Q298 30 291 18 Q244 13 204 17 Q199 25 193 17 Q144 13 112 18 Q106 28 99 18
               Q62 13 42 17 Q36 23 30 17 Q16 14 6 18 Z" />
    </svg>
  );
}

export function CornerRibbon() {
  return <div className="xm-ribbon" aria-hidden="true" />;
}

export function Bow() {
  return (
    <motion.svg className="xm-bow" viewBox="0 0 64 48" aria-hidden="true"
      initial={{ scale: 0, rotate: -40 }}
      animate={{ scale: 1, rotate: 12 }}
      transition={{ delay: 0.9, type: 'spring', stiffness: 260, damping: 12 }}
    >
      <path d="M32 24 C18 4 2 8 6 20 C9 30 22 28 32 24 Z" fill="#c8263f" />
      <path d="M32 24 C46 4 62 8 58 20 C55 30 42 28 32 24 Z" fill="#b01f36" />
      <path d="M30 26 L20 46 L26 43 L29 47 L32 28 Z" fill="#a51b31" />
      <path d="M34 26 L44 46 L38 43 L35 47 L32 28 Z" fill="#c8263f" />
      <path d="M12 16 C16 12 22 14 26 20" stroke="#ff7d8c" strokeWidth="1.6" fill="none" opacity="0.6" strokeLinecap="round" />
      <circle cx="32" cy="24" r="5.5" fill="#e33c55" />
      <circle cx="30.4" cy="22.4" r="1.6" fill="#fff" opacity="0.5" />
    </motion.svg>
  );
}

export function SantaHat() {
  return (
    <svg className="xm-hat" viewBox="0 0 40 34" aria-hidden="true">
      <path d="M6 26 C8 12 18 4 30 6 C36 7 38 14 36 20 C33 15 29 14 27 17 L30 26 Z" fill="#d42a43" />
      <path d="M30 6 C36 7 38 14 36 20 C34 16 31 14 29 15 Z" fill="#a81d33" />
      <rect x="3" y="24" width="30" height="8" rx="4" fill="#f3f6f8" />
      <circle cx="36" cy="22" r="4" fill="#f3f6f8" />
    </svg>
  );
}

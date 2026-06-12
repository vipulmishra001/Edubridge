import { motion } from 'framer-motion';

const HeroIllustration = () => (
  <svg viewBox="0 0 520 420" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full max-w-lg">
    <motion.ellipse
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ duration: 0.8 }}
      cx="260" cy="380" rx="200" ry="20" fill="#BFDBFE" fillOpacity="0.5"
    />

    <motion.rect
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.2, duration: 0.6 }}
      x="80" y="200" width="360" height="12" rx="6" fill="#93C5FD"
    />
    <motion.rect
      initial={{ y: 30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.3, duration: 0.6 }}
      x="100" y="212" width="320" height="140" rx="16" fill="#2563EB" fillOpacity="0.08" stroke="#93C5FD" strokeWidth="2"
    />

    <motion.g
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.4, duration: 0.7 }}
    >
      <circle cx="180" cy="160" r="36" fill="#FDE68A" />
      <rect x="155" y="196" width="50" height="70" rx="12" fill="#60A5FA" />
      <rect x="140" y="250" width="30" height="50" rx="8" fill="#3B82F6" />
      <rect x="190" y="250" width="30" height="50" rx="8" fill="#3B82F6" />
      <circle cx="172" cy="155" r="4" fill="#1E293B" />
      <circle cx="188" cy="155" r="4" fill="#1E293B" />
      <path d="M172 168 Q180 176 188 168" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
    </motion.g>

    <motion.g
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.55, duration: 0.7 }}
    >
      <circle cx="260" cy="145" r="38" fill="#FCA5A5" />
      <rect x="232" y="183" width="56" height="75" rx="12" fill="#818CF8" />
      <rect x="218" y="240" width="32" height="55" rx="8" fill="#6366F1" />
      <rect x="270" y="240" width="32" height="55" rx="8" fill="#6366F1" />
      <circle cx="250" cy="140" r="4" fill="#1E293B" />
      <circle cx="270" cy="140" r="4" fill="#1E293B" />
      <path d="M250 154 Q260 162 270 154" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
    </motion.g>

    <motion.g
      initial={{ y: 40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ delay: 0.7, duration: 0.7 }}
    >
      <circle cx="340" cy="155" r="34" fill="#A5F3FC" />
      <rect x="318" y="189" width="48" height="68" rx="12" fill="#34D399" />
      <rect x="305" y="243" width="28" height="48" rx="8" fill="#10B981" />
      <rect x="351" y="243" width="28" height="48" rx="8" fill="#10B981" />
      <circle cx="332" cy="150" r="4" fill="#1E293B" />
      <circle cx="348" cy="150" r="4" fill="#1E293B" />
      <path d="M332 163 Q340 171 348 163" stroke="#1E293B" strokeWidth="2" fill="none" strokeLinecap="round" />
    </motion.g>

    <motion.g
      animate={{ y: [0, -6, 0] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    >
      <rect x="130" y="230" width="60" height="45" rx="8" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="2" />
      <line x1="140" y1="245" x2="180" y2="245" stroke="#F59E0B" strokeWidth="2" />
      <line x1="140" y1="255" x2="175" y2="255" stroke="#F59E0B" strokeWidth="2" />
      <line x1="140" y1="265" x2="170" y2="265" stroke="#F59E0B" strokeWidth="2" />
    </motion.g>

    <motion.g
      animate={{ y: [0, -8, 0] }}
      transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
    >
      <rect x="300" y="220" width="70" height="50" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2" />
      <rect x="310" y="228" width="50" height="30" rx="4" fill="#2563EB" fillOpacity="0.2" />
      <circle cx="335" cy="243" r="8" fill="#2563EB" fillOpacity="0.4" />
    </motion.g>

    <motion.circle
      animate={{ scale: [1, 1.1, 1] }}
      transition={{ duration: 2, repeat: Infinity }}
      cx="420" cy="100" r="30" fill="#FDE68A" fillOpacity="0.6"
    />
    <motion.circle
      animate={{ scale: [1, 1.15, 1] }}
      transition={{ duration: 2.5, repeat: Infinity, delay: 0.3 }}
      cx="60" cy="120" r="24" fill="#BFDBFE" fillOpacity="0.7"
    />
    <motion.circle
      animate={{ scale: [1, 1.08, 1] }}
      transition={{ duration: 2.2, repeat: Infinity, delay: 0.6 }}
      cx="460" cy="200" r="18" fill="#C4B5FD" fillOpacity="0.6"
    />
  </svg>
);

export default HeroIllustration;

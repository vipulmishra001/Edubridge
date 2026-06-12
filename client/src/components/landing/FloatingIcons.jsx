import { motion } from 'framer-motion';
import { BookOpen, GraduationCap, Pencil, Laptop } from 'lucide-react';

const icons = [
  { Icon: BookOpen, color: 'bg-amber-400', top: '12%', left: '8%', delay: 0 },
  { Icon: GraduationCap, color: 'bg-primary-500', top: '20%', right: '10%', delay: 0.5 },
  { Icon: Pencil, color: 'bg-emerald-400', bottom: '30%', left: '5%', delay: 1 },
  { Icon: Laptop, color: 'bg-violet-400', bottom: '20%', right: '8%', delay: 1.5 },
];

const FloatingIcons = () => (
  <div className="pointer-events-none absolute inset-0 overflow-hidden">
    {icons.map(({ Icon, color, top, left, right, bottom, delay }, i) => (
      <motion.div
        key={i}
        className={`absolute flex h-12 w-12 items-center justify-center rounded-2xl ${color} text-white shadow-lg shadow-black/10 md:h-14 md:w-14`}
        style={{ top, left, right, bottom }}
        animate={{ y: [0, -12, 0], rotate: [0, 5, -5, 0] }}
        transition={{ duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay }}
      >
        <Icon className="h-5 w-5 md:h-6 md:w-6" />
      </motion.div>
    ))}
  </div>
);

export default FloatingIcons;

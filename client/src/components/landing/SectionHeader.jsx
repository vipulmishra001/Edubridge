import { motion } from 'framer-motion';

const SectionHeader = ({ badge, title, subtitle, center = true }) => (
  <motion.div
    initial={{ opacity: 0, y: 24 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.5 }}
    className={center ? 'text-center' : ''}
  >
    {badge && (
      <span className="inline-block rounded-full bg-primary-100 px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-primary-600">
        {badge}
      </span>
    )}
    <h2 className="section-title mt-3">{title}</h2>
    {subtitle && (
      <p className={`section-subtitle mt-3 ${center ? 'mx-auto' : ''}`}>{subtitle}</p>
    )}
  </motion.div>
);

export default SectionHeader;

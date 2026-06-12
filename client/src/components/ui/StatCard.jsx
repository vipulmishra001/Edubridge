import { motion } from 'framer-motion';

const colorMap = {
  blue: 'from-primary-500 to-primary-600',
  indigo: 'from-indigo-500 to-indigo-600',
  sky: 'from-sky-500 to-sky-600',
  cyan: 'from-cyan-500 to-cyan-600',
};

const StatCard = ({ title, value, icon: Icon, color = 'blue', delay = 0 }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="card group"
  >
    <div className="flex items-start justify-between">
      <div>
        <p className="text-sm font-medium text-slate-500">{title}</p>
        <p className="mt-2 font-display text-3xl font-bold text-slate-900">{value}</p>
      </div>
      <div
        className={`flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br ${colorMap[color]} text-white shadow-lg transition-transform duration-300 group-hover:scale-110`}
      >
        <Icon className="h-6 w-6" />
      </div>
    </div>
  </motion.div>
);

export default StatCard;

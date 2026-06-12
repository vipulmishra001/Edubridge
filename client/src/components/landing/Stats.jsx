import { motion } from 'framer-motion';
import { Users, School, CalendarHeart, TrendingUp } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '500+',
    label: 'Students Supported',
    color: 'from-primary-500 to-primary-600',
    bg: 'bg-primary-50',
    iconColor: 'text-primary-600',
  },
  {
    icon: School,
    value: '25+',
    label: 'Partner Schools',
    color: 'from-sky-400 to-sky-500',
    bg: 'bg-sky-50',
    iconColor: 'text-sky-500',
  },
  {
    icon: CalendarHeart,
    value: '15+',
    label: 'Years of Impact',
    color: 'from-violet-400 to-violet-500',
    bg: 'bg-violet-50',
    iconColor: 'text-violet-500',
  },
  {
    icon: TrendingUp,
    value: '98%',
    label: 'Success Rate',
    color: 'from-emerald-400 to-emerald-500',
    bg: 'bg-emerald-50',
    iconColor: 'text-emerald-500',
  },
];

const Stats = () => (
  <section id="stats" className="relative -mt-8 pb-20 lg:-mt-12">
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1, duration: 0.5 }}
            whileHover={{ y: -8, scale: 1.02 }}
            className="group relative overflow-hidden rounded-3xl border border-white bg-white p-6 shadow-lg shadow-slate-200/50 transition-shadow hover:shadow-xl hover:shadow-primary-200/40"
          >
            <div className={`mb-4 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${stat.bg} transition-transform group-hover:scale-110`}>
              <stat.icon className={`h-7 w-7 ${stat.iconColor}`} />
            </div>
            <p className={`font-display text-3xl font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}>
              {stat.value}
            </p>
            <p className="mt-1 text-sm font-medium text-slate-600">{stat.label}</p>
            <div className={`absolute -right-4 -top-4 h-24 w-24 rounded-full bg-gradient-to-br ${stat.color} opacity-5 transition-opacity group-hover:opacity-10`} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Stats;

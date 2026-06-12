import { motion } from 'framer-motion';
import {
  GraduationCap,
  BookMarked,
  Users2,
  HandHeart,
  Bus,
  Stethoscope,
  ArrowUpRight,
} from 'lucide-react';
import SectionHeader from './SectionHeader';

const services = [
  {
    icon: GraduationCap,
    title: 'Scholarship Programs',
    desc: 'Financial support so money never stands between you and your dreams.',
    color: 'bg-primary-500',
    light: 'bg-primary-50',
  },
  {
    icon: BookMarked,
    title: 'Learning Resources',
    desc: 'Books, laptops, and study kits delivered right to partner schools.',
    color: 'bg-amber-500',
    light: 'bg-amber-50',
  },
  {
    icon: Users2,
    title: 'Mentorship',
    desc: 'Real mentors who have been there — guiding you through school and beyond.',
    color: 'bg-violet-500',
    light: 'bg-violet-50',
  },
  {
    icon: HandHeart,
    title: 'Community Outreach',
    desc: 'Workshops, camps, and events that bring learning to every neighborhood.',
    color: 'bg-rose-500',
    light: 'bg-rose-50',
  },
  {
    icon: Bus,
    title: 'Transport Support',
    desc: 'Safe rides to school so distance never keeps you from class.',
    color: 'bg-cyan-500',
    light: 'bg-cyan-50',
  },
  {
    icon: Stethoscope,
    title: 'Health & Wellness',
    desc: 'Check-ups, nutrition, and mental health support for enrolled students.',
    color: 'bg-emerald-500',
    light: 'bg-emerald-50',
  },
];

const Services = () => (
  <section id="services" className="py-20 lg:py-28">
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <SectionHeader
        badge="Our Programs"
        title="Everything You Need to Succeed"
        subtitle="Six programs designed around real student needs — pick what fits you, or use them all."
      />

      <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <motion.div
            key={service.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.45 }}
            whileHover={{ y: -8 }}
            className="group relative cursor-default overflow-hidden rounded-3xl border border-slate-100 bg-white p-7 shadow-md shadow-slate-200/50 transition-all hover:shadow-xl hover:shadow-primary-100/60"
          >
            <div className={`mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl ${service.light} transition-all group-hover:scale-110`}>
              <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${service.color} text-white shadow-md`}>
                <service.icon className="h-5 w-5" />
              </div>
            </div>
            <h3 className="font-display text-lg font-bold text-slate-900">{service.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">{service.desc}</p>
            <div className="mt-5 flex items-center gap-1 text-sm font-semibold text-primary-600 opacity-0 transition-opacity group-hover:opacity-100">
              Learn more <ArrowUpRight className="h-4 w-4" />
            </div>
            <div className={`absolute -right-6 -top-6 h-24 w-24 rounded-full ${service.light} opacity-60 transition-transform group-hover:scale-150`} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;

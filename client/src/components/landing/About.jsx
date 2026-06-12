import { motion } from 'framer-motion';
import { Target, Eye, HeartHandshake } from 'lucide-react';
import SectionHeader from './SectionHeader';

const cards = [
  {
    icon: Target,
    title: 'Our Mission',
    desc: 'Open doors for every student through scholarships, learning resources, and hands-on mentorship.',
    gradient: 'from-primary-500 to-primary-600',
    illustration: (
      <svg viewBox="0 0 120 100" className="h-24 w-28 opacity-90">
        <circle cx="60" cy="50" r="35" fill="#DBEAFE" />
        <circle cx="60" cy="50" r="22" fill="#2563EB" fillOpacity="0.2" stroke="#2563EB" strokeWidth="2" />
        <circle cx="60" cy="50" r="6" fill="#2563EB" />
        <line x1="60" y1="50" x2="60" y2="25" stroke="#2563EB" strokeWidth="3" strokeLinecap="round" />
        <polygon points="55,28 60,18 65,28" fill="#2563EB" />
      </svg>
    ),
  },
  {
    icon: Eye,
    title: 'Our Vision',
    desc: 'A future where talent — not background — decides who gets to dream big and achieve more.',
    gradient: 'from-violet-500 to-purple-500',
    illustration: (
      <svg viewBox="0 0 120 100" className="h-24 w-28 opacity-90">
        <ellipse cx="60" cy="50" rx="40" ry="28" fill="#EDE9FE" />
        <ellipse cx="60" cy="50" rx="22" ry="16" fill="#8B5CF6" fillOpacity="0.2" stroke="#8B5CF6" strokeWidth="2" />
        <circle cx="60" cy="50" r="10" fill="#8B5CF6" fillOpacity="0.5" />
        <circle cx="60" cy="50" r="5" fill="#8B5CF6" />
      </svg>
    ),
  },
  {
    icon: HeartHandshake,
    title: 'Our Values',
    desc: 'Empathy, inclusion, and community — we grow together, support each other, and celebrate every win.',
    gradient: 'from-emerald-500 to-teal-500',
    illustration: (
      <svg viewBox="0 0 120 100" className="h-24 w-28 opacity-90">
        <circle cx="40" cy="45" r="18" fill="#D1FAE5" />
        <circle cx="80" cy="45" r="18" fill="#D1FAE5" />
        <path d="M30 55 Q60 85 90 55" fill="#10B981" fillOpacity="0.3" stroke="#10B981" strokeWidth="2" />
        <path d="M50 40 L60 50 L75 32" stroke="#10B981" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

const About = () => (
  <section id="about" className="bg-[#F8FAFC] py-20 lg:py-28">
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <SectionHeader
        badge="About EduBridge"
        title="Built by Students, For Students"
        subtitle="We're a youth-led NGO on a mission to make quality education accessible, fun, and full of possibility."
      />

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {cards.map((card, i) => (
          <motion.div
            key={card.title}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            whileHover={{ y: -6 }}
            className="group relative overflow-hidden rounded-3xl border border-slate-100 bg-white p-8 shadow-lg shadow-slate-200/40 transition-all hover:shadow-xl hover:shadow-primary-100/50"
          >
            <div className="flex items-start justify-between">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${card.gradient} text-white shadow-lg`}>
                <card.icon className="h-6 w-6" />
              </div>
              {card.illustration}
            </div>
            <h3 className="mt-6 font-display text-xl font-bold text-slate-900">{card.title}</h3>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">{card.desc}</p>
            <div className={`absolute bottom-0 left-0 h-1 w-0 rounded-full bg-gradient-to-r ${card.gradient} transition-all duration-500 group-hover:w-full`} />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default About;

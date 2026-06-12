import { motion } from 'framer-motion';
import { Quote, Star } from 'lucide-react';
import SectionHeader from './SectionHeader';

const stories = [
  {
    name: 'Priya Sharma',
    achievement: 'Topped Class 12 Board Exams',
    testimonial:
      'EduBridge gave me a scholarship and a mentor who believed in me when I couldn\'t believe in myself. Today I\'m heading to college!',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop&crop=face',
    color: 'ring-primary-200',
    badge: 'bg-primary-100 text-primary-700',
  },
  {
    name: 'Rahul Verma',
    achievement: 'Won State Science Olympiad',
    testimonial:
      'The learning resources and workshop sessions helped me discover my passion for science. EduBridge changed my entire outlook.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face',
    color: 'ring-violet-200',
    badge: 'bg-violet-100 text-violet-700',
  },
  {
    name: 'Ananya Patel',
    achievement: 'First in Family to Attend University',
    testimonial:
      'From a small village to a university campus — EduBridge made the impossible feel possible. I\'m forever grateful.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=400&fit=crop&crop=face',
    color: 'ring-emerald-200',
    badge: 'bg-emerald-100 text-emerald-700',
  },
];

const StudentSuccess = () => (
  <section id="stories" className="bg-gradient-to-b from-[#F8FAFC] to-white py-20 lg:py-28">
    <div className="mx-auto max-w-7xl px-4 lg:px-8">
      <SectionHeader
        badge="Real Impact"
        title="Student Success Stories"
        subtitle="Meet the students whose lives were transformed through EduBridge programs."
      />

      <div className="mt-14 grid gap-8 md:grid-cols-3">
        {stories.map((story, i) => (
          <motion.article
            key={story.name}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15, duration: 0.5 }}
            whileHover={{ y: -8 }}
            className="group relative flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-lg shadow-slate-200/50 transition-all hover:shadow-xl hover:shadow-primary-100/50"
          >
            <div className="relative h-48 overflow-hidden bg-gradient-to-br from-primary-100 to-secondary/30">
              <img
                src={story.image}
                alt={story.name}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4">
                <span className={`inline-block rounded-full px-3 py-1 text-xs font-bold ${story.badge}`}>
                  {story.achievement}
                </span>
              </div>
            </div>

            <div className="flex flex-1 flex-col p-6">
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <Quote className="mt-3 h-6 w-6 text-primary-200" />
              <p className="mt-2 flex-1 text-sm italic leading-relaxed text-slate-600">
                "{story.testimonial}"
              </p>
              <div className={`mt-5 flex items-center gap-3 border-t border-slate-100 pt-5`}>
                <img
                  src={story.image}
                  alt=""
                  className={`h-10 w-10 rounded-full object-cover ring-2 ${story.color}`}
                />
                <div>
                  <p className="font-display font-bold text-slate-900">{story.name}</p>
                  <p className="text-xs text-slate-500">EduBridge Scholar</p>
                </div>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </div>
  </section>
);

export default StudentSuccess;

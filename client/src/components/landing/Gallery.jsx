import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ZoomIn } from 'lucide-react';
import SectionHeader from './SectionHeader';

const galleryItems = [
  {
    src: 'https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=600&h=500&fit=crop',
    title: 'Students Learning',
    category: 'Education',
    span: 'md:col-span-2 md:row-span-2',
    tall: true,
  },
  {
    src: 'https://images.unsplash.com/photo-1517486808906-6ca8b3f4e1c1?w=600&h=400&fit=crop',
    title: 'Workshop Session',
    category: 'Workshops',
    span: '',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=600&h=400&fit=crop',
    title: 'Community Event',
    category: 'Community',
    span: '',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=600&h=400&fit=crop',
    title: 'Mentorship Program',
    category: 'Mentorship',
    span: 'md:col-span-2',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?w=600&h=400&fit=crop',
    title: 'Study Group',
    category: 'Education',
    span: '',
    tall: false,
  },
  {
    src: 'https://images.unsplash.com/photo-1427504490124-173bfcb3f530?w=600&h=400&fit=crop',
    title: 'Graduation Day',
    category: 'Celebration',
    span: '',
    tall: false,
  },
];

const Gallery = () => {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          badge="Our Journey"
          title="Life at EduBridge"
          subtitle="Snapshots from classrooms, workshops, community events, and mentorship sessions."
        />

        <div className="mt-14 grid auto-rows-[200px] grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-4">
          {galleryItems.map((item, i) => (
            <motion.button
              key={item.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelected(item)}
              className={`group relative overflow-hidden rounded-3xl ${item.span} ${item.tall ? 'min-h-[280px] md:min-h-0' : ''}`}
            >
              <img
                src={item.src}
                alt={item.title}
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-slate-900/20 to-transparent opacity-80 transition-opacity group-hover:opacity-100" />
              <div className="absolute inset-0 flex flex-col justify-end p-5 text-left">
                <span className="mb-1 inline-block w-fit rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold text-white backdrop-blur-sm">
                  {item.category}
                </span>
                <p className="font-display text-lg font-bold text-white">{item.title}</p>
              </div>
              <div className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-sm transition-opacity group-hover:opacity-100">
                <ZoomIn className="h-5 w-5" />
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/80 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-h-[85vh] max-w-3xl overflow-hidden rounded-3xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img src={selected.src} alt={selected.title} className="max-h-[75vh] w-full object-cover" />
              <div className="bg-white p-5">
                <p className="font-display text-xl font-bold text-slate-900">{selected.title}</p>
                <p className="text-sm text-slate-500">{selected.category}</p>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-lg hover:bg-white"
              >
                <X className="h-5 w-5" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;

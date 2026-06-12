import { motion } from 'framer-motion';
import { ArrowRight, Users } from 'lucide-react';
import HeroIllustration from './HeroIllustration';
import FloatingIcons from './FloatingIcons';

const Hero = () => (
  <section
    id="home"
    className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#EFF6FF] via-[#F8FAFC] to-[#DBEAFE] pt-24 pb-16 lg:pt-28 lg:pb-24"
  >
    <div className="absolute inset-0">
      <div className="absolute right-0 top-20 h-72 w-72 rounded-full bg-primary-200/40 blur-3xl" />
      <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-secondary/30 blur-3xl" />
      <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-accent/10 blur-3xl" />
    </div>

    <FloatingIcons />

    <div className="relative mx-auto max-w-7xl px-4 lg:px-8">
      <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 rounded-full border border-primary-200 bg-white/80 px-4 py-2 text-sm font-semibold text-primary-700 shadow-sm backdrop-blur-sm"
          >
            <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Connecting Students with Opportunities
          </motion.span>

          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.15] text-slate-900 sm:text-5xl lg:text-[3.4rem]">
            Together, We Build{' '}
            <span className="relative inline-block">
              <span className="relative z-10 bg-gradient-to-r from-primary-600 via-primary-500 to-secondary bg-clip-text text-transparent">
                Brighter Futures
              </span>
              <motion.span
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.8, duration: 0.6 }}
                className="absolute -bottom-1 left-0 h-3 rounded-full bg-primary-200/60"
              />
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
            EduBridge empowers students with scholarships, mentorship, and community
            programs — because every young mind deserves a chance to shine.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#services"
              className="group inline-flex items-center gap-2 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 px-7 py-3.5 text-sm font-bold text-white shadow-xl shadow-primary-500/25 transition-all hover:-translate-y-1 hover:shadow-primary-500/40"
            >
              Explore Programs
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-2xl border-2 border-primary-200 bg-white/80 px-7 py-3.5 text-sm font-bold text-primary-600 shadow-sm backdrop-blur-sm transition-all hover:-translate-y-1 hover:border-primary-400 hover:bg-white"
            >
              <Users className="h-4 w-4" />
              Join Us
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="relative flex justify-center"
        >
          <div className="relative rounded-3xl bg-white/50 p-6 shadow-2xl shadow-primary-500/10 backdrop-blur-sm ring-1 ring-white/80">
            <HeroIllustration />
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Hero;

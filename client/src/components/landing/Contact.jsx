import { useState } from 'react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { Mail, Phone, MapPin, Send, MessageCircle, Clock } from 'lucide-react';
import SectionHeader from './SectionHeader';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) {
      toast.error('Please fill in all fields');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      toast.success('Message sent! We\'ll get back to you soon 🎉');
      setForm({ name: '', email: '', message: '' });
      setLoading(false);
    }, 800);
  };

  const contactInfo = [
    { icon: Mail, label: 'Email Us', value: 'hello@edubridge.org', color: 'bg-primary-100 text-primary-600' },
    { icon: Phone, label: 'Call Us', value: '+91 98765 43210', color: 'bg-sky-100 text-sky-600' },
    { icon: MapPin, label: 'Visit Us', value: '42 Campus Road, Education Hub, New Delhi - 110001', color: 'bg-violet-100 text-violet-600' },
    { icon: Clock, label: 'Office Hours', value: 'Mon – Sat, 9:00 AM – 6:00 PM', color: 'bg-emerald-100 text-emerald-600' },
  ];

  return (
    <section id="contact" className="bg-[#F8FAFC] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeader
          badge="Get In Touch"
          title="Let's Connect!"
          subtitle="Whether you want to volunteer, partner, or just say hi — we'd love to hear from you."
        />

        <div className="mt-14 grid gap-10 lg:grid-cols-2">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-5"
          >
            {contactInfo.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-start gap-4 rounded-3xl border border-white bg-white p-5 shadow-md shadow-slate-200/40 transition-all hover:shadow-lg"
              >
                <div className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-2xl ${item.color}`}>
                  <item.icon className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-400">{item.label}</p>
                  <p className="mt-1 font-medium text-slate-800">{item.value}</p>
                </div>
              </motion.div>
            ))}

            <div className="rounded-3xl bg-gradient-to-br from-primary-600 to-primary-500 p-6 text-white shadow-xl shadow-primary-500/20">
              <MessageCircle className="h-8 w-8 opacity-80" />
              <p className="mt-3 font-display text-lg font-bold">Want to volunteer?</p>
              <p className="mt-1 text-sm text-primary-100">
                Join our team of student volunteers and make a real difference in your community.
              </p>
            </div>
          </motion.div>

          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-100 bg-white p-8 shadow-lg shadow-slate-200/40"
          >
            <h3 className="font-display text-xl font-bold text-slate-900">Send us a message</h3>
            <p className="mt-1 text-sm text-slate-500">We'll respond within 24 hours</p>

            <div className="mt-6 space-y-5">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Your Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-field rounded-2xl"
                  placeholder="What should we call you?"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Email Address</label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input-field rounded-2xl"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">Message</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  rows={4}
                  className="input-field resize-none rounded-2xl"
                  placeholder="Tell us how we can help..."
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 py-3.5 text-sm font-bold text-white shadow-lg shadow-primary-500/25 transition-all hover:-translate-y-0.5 hover:shadow-primary-500/40 disabled:opacity-60"
              >
                {loading ? 'Sending...' : (
                  <>
                    Send Message
                    <Send className="h-4 w-4" />
                  </>
                )}
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
};

export default Contact;

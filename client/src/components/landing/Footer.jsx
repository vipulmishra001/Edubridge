import { GraduationCap, Facebook, Instagram, Twitter, Linkedin, Heart } from 'lucide-react';

const quickLinks = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Programs' },
  { href: '#stories', label: 'Stories' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#contact', label: 'Contact' },
];

const socials = [
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
];

const Footer = () => (
  <footer className="bg-slate-900 text-slate-400">
    <div className="mx-auto max-w-7xl px-4 py-14 lg:px-8">
      <div className="grid gap-10 md:grid-cols-3">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-primary-500 to-primary-700">
              <GraduationCap className="h-5 w-5 text-white" />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-white">EduBridge</span>
              <p className="text-xs text-primary-400">Students First</p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed">
            Connecting students with opportunities for a better future. Built with love by students, for students.
          </p>
          <div className="mt-5 flex gap-3">
            {socials.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800 text-slate-400 transition-all hover:bg-primary-600 hover:text-white"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2.5">
            {quickLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-sm transition-colors hover:text-primary-400">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-sm font-bold uppercase tracking-wider text-white">Stay Updated</h4>
          <p className="mt-4 text-sm leading-relaxed">
            Follow us on social media for the latest programs, success stories, and volunteer opportunities.
          </p>
          <p className="mt-4 flex items-center gap-1.5 text-sm text-primary-400">
            <Heart className="h-4 w-4 fill-current" />
            Made with passion for education
          </p>
        </div>
      </div>

      <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 sm:flex-row">
        <p className="text-sm">
          &copy; {new Date().getFullYear()} EduBridge NGO. All rights reserved.
        </p>
        <p className="text-xs text-slate-500">
          Connecting Students with Opportunities for a Better Future
        </p>
      </div>
    </div>
  </footer>
);

export default Footer;

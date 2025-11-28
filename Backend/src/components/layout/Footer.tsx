import React from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin, Ticket, Send, Youtube, Linkedin } from 'lucide-react';

interface FooterProps {
  isDarkMode: boolean;
}

const Footer: React.FC<FooterProps> = ({ isDarkMode }) => {
  const prefersReducedMotion = useReducedMotion();

  const getMotionProps = (delay: number) => prefersReducedMotion ? {} : ({
    initial: { opacity: 0, y: 24 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: { duration: 0.5, delay, ease: 'easeOut' }
  } as const);

  return (
    <footer className="relative overflow-hidden bg-gradient-to-r from-slate-800 via-blue-900 to-slate-800">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_50%)]" />
      <div className="relative">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <motion.div {...getMotionProps(0)} className="flex items-center gap-3 mb-8">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-600 flex items-center justify-center">
              <Ticket className="h-4 w-4 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">Passify</h2>
              <p className="text-gray-400 text-xs">Your Gateway to Amazing Events</p>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <motion.div {...getMotionProps(0.05)}>
              <p className="text-gray-400 text-xs mb-4 leading-relaxed">
                Book tickets for movies, concerts and sports events.
              </p>
              <div className="flex items-center gap-2">
                {[
                  { Icon: Facebook, href: '#', label: 'Facebook' },
                  { Icon: Instagram, href: '#', label: 'Instagram' },
                  { Icon: Twitter, href: '#', label: 'Twitter' },
                  { Icon: Linkedin, href: '#', label: 'LinkedIn' }
                ].map(({ Icon, href, label }) => (
                  <motion.a
                    key={label}
                    href={href}
                    aria-label={label}
                    whileHover={{ scale: 1.1 }}
                    className="inline-flex items-center justify-center h-8 w-8 rounded-lg bg-white/10 text-gray-400 hover:text-blue-400 hover:bg-white/20 transition-all"
                  >
                    <Icon className="h-4 w-4" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <motion.div {...getMotionProps(0.1)}>
              <h3 className="text-white font-semibold text-xs mb-3">Quick Links</h3>
              <ul className="space-y-2">
                {[
                  { to: '/', label: 'Home' },
                  { to: '/entertainment', label: 'Entertainment' },
                  { to: '/events', label: 'Events' },
                  { to: '/about', label: 'About' }
                ].map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-xs text-gray-400 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...getMotionProps(0.15)}>
              <h3 className="text-white font-semibold text-xs mb-3">Categories</h3>
              <ul className="space-y-2">
                {[
                  { to: '/movies', label: 'Movies' },
                  { to: '/concerts', label: 'Concerts' },
                  { to: '/sports', label: 'Sports' },
                  { to: '/hotel-booking', label: 'Hotels' }
                ].map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="text-xs text-gray-400 hover:text-white transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div {...getMotionProps(0.2)}>
              <h3 className="text-white font-semibold text-xs mb-3">Contact</h3>
              <ul className="space-y-2">
                <li className="flex items-center gap-2">
                  <Mail className="h-3 w-3 text-blue-400" />
                  <span className="text-gray-400 text-xs">support@passify.com</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="h-3 w-3 text-blue-400" />
                  <span className="text-gray-400 text-xs">+91 9199832950</span>
                </li>
                <li className="flex items-center gap-2">
                  <MapPin className="h-3 w-3 text-blue-400" />
                  <span className="text-gray-400 text-xs">Vijayawada</span>
                </li>
              </ul>
            </motion.div>


          </div>

          <motion.div {...getMotionProps(0.3)} className="mt-6 pt-4 border-t border-white/10">
            <div className="flex flex-col md:flex-row justify-between items-center gap-3">
              <p className="text-gray-500 text-xs text-center md:text-left">
                © {new Date().getFullYear()} Passify. All rights reserved.
              </p>
              <div className="flex items-center gap-4">
                <Link to="/privacy" className="text-xs text-gray-500 hover:text-white transition-colors">Privacy</Link>
                <Link to="/terms" className="text-xs text-gray-500 hover:text-white transition-colors">Terms</Link>
                <Link to="/support" className="text-xs text-gray-500 hover:text-white transition-colors">Support</Link>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
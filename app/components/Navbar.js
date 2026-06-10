'use client';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import { Menu, X } from 'lucide-react';

const navLinks = ['About', 'Skills', 'Experience', 'Projects', 'Education', 'Contact'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('');
  const { themes, activeTheme, setActiveTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
    setActive(id);
  };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'nav-blur' : ''}`}
    >
      <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
        {/* Logo */}
        <motion.div
          whileHover={{ scale: 1.05 }}
          className="text-xl font-bold gradient-text cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          KY
          <span style={{ color: 'var(--accent)', fontWeight: 900 }}>.</span>
        </motion.div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link}
              onClick={() => scrollTo(link)}
              className="text-sm font-medium transition-all duration-300 relative group"
              style={{ color: active === link ? 'var(--accent)' : 'var(--fg2)' }}
            >
              {link}
              <span
                className="absolute -bottom-1 left-0 w-0 h-px transition-all duration-300 group-hover:w-full"
                style={{ background: 'var(--accent)' }}
              />
            </button>
          ))}
        </div>

        {/* Theme Switcher */}
        <div className="hidden md:flex items-center gap-2">
          {themes.map((t) => (
            <motion.button
              key={t.name}
              whileHover={{ scale: 1.3 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setActiveTheme(t)}
              title={t.name}
              className="rounded-full transition-all duration-200"
              style={{
                width: 16,
                height: 16,
                background: t.accent,
                boxShadow: activeTheme.name === t.name ? `0 0 10px ${t.accent}` : 'none',
                border: activeTheme.name === t.name ? `2px solid white` : '2px solid transparent',
              }}
            />
          ))}
        </div>

        {/* Mobile menu button */}
        <button className="md:hidden" onClick={() => setOpen(!open)} style={{ color: 'var(--fg)' }}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden nav-blur border-t"
            style={{ borderColor: 'var(--border)' }}
          >
            <div className="px-6 py-4 flex flex-col gap-4">
              {navLinks.map((link) => (
                <button
                  key={link}
                  onClick={() => scrollTo(link)}
                  className="text-left text-sm font-medium"
                  style={{ color: 'var(--fg2)' }}
                >
                  {link}
                </button>
              ))}
              <div className="flex gap-2 pt-2">
                {themes.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => setActiveTheme(t)}
                    className="rounded-full"
                    style={{
                      width: 20, height: 20,
                      background: t.accent,
                      border: activeTheme.name === t.name ? '2px solid white' : '2px solid transparent',
                    }}
                  />
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

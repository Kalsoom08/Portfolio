'use client';
import { motion } from 'framer-motion';
import { GitFork, Link, Mail, Heart } from 'lucide-react';
import { data } from '../data/portfolio';

export default function Footer() {
  return (
    <footer
      className="py-12 px-8 border-t text-center"
      style={{ borderColor: 'var(--border)' }}
    >
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="text-2xl font-black gradient-text mb-4"
        >
          Kalsoom Yousafzai
        </motion.div>
        <p className="text-sm mb-6" style={{ color: 'var(--fg2)' }}>
          Full-Stack Web Developer · MERN Stack Specialist · Peshawar, Pakistan
        </p>
        <div className="flex justify-center gap-4 mb-6">
          {[
            { icon: GitFork, href: data.github },
            { icon: Link, href: data.linkedin },
            { icon: Mail, href: `mailto:${data.email}` },
          ].map(({ icon: Icon, href }, i) => (
            <motion.a
              key={i}
              href={href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.2 }}
              className="p-2.5 glass rounded-xl"
              style={{ color: 'var(--fg2)' }}
            >
              <Icon size={18} />
            </motion.a>
          ))}
        </div>
        <p className="text-xs flex items-center justify-center gap-1" style={{ color: 'var(--fg2)' }}>
          Built with <Heart size={12} style={{ color: 'var(--accent)' }} fill="var(--accent)" /> using Next.js, Framer Motion & Tailwind CSS
        </p>
      </div>
    </footer>
  );
}

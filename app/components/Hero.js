'use client';
import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { GitFork, Link, Mail, ArrowDown, Download } from 'lucide-react';
import { data } from '../data/portfolio';

const FloatingParticle = ({ style }) => (
  <motion.div
    className="absolute rounded-full"
    style={{ background: 'var(--accent)', opacity: 0.15, ...style }}
    animate={{
      y: [0, -30, 0],
      x: [0, 10, 0],
      scale: [1, 1.2, 1],
      opacity: [0.15, 0.3, 0.15],
    }}
    transition={{
      duration: style.duration || 6,
      repeat: Infinity,
      ease: 'easeInOut',
      delay: style.delay || 0,
    }}
  />
);

export default function Hero() {
  const particles = [
    { width: 4, height: 4, top: '20%', left: '10%', duration: 7, delay: 0 },
    { width: 6, height: 6, top: '60%', left: '5%', duration: 9, delay: 1 },
    { width: 3, height: 3, top: '80%', left: '15%', duration: 6, delay: 2 },
    { width: 5, height: 5, top: '30%', right: '10%', duration: 8, delay: 0.5 },
    { width: 4, height: 4, top: '70%', right: '8%', duration: 7, delay: 1.5 },
    { width: 8, height: 8, top: '15%', right: '20%', duration: 10, delay: 3 },
    { width: 3, height: 3, top: '50%', left: '50%', duration: 5, delay: 2 },
    { width: 5, height: 5, top: '40%', left: '80%', duration: 8, delay: 1 },
  ];

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.12 } },
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.23, 1, 0.32, 1] } },
  };

  return (
    <section
      id="about"
      className="py-32 px-8 relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `linear-gradient(var(--accent) 1px, transparent 1px), linear-gradient(90deg, var(--accent) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Radial fade on grid */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 30%, var(--bg) 80%)',
        }}
      />

      {/* Floating particles */}
      {particles.map((p, i) => (
        <FloatingParticle key={i} style={p} />
      ))}

      {/* Center glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full"
        style={{
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, var(--accent-glow) 0%, transparent 65%)',
          opacity: 0.3,
        }}
      />

      {/* Content */}
      <motion.div
        className="relative z-10 text-center px-8 max-w-4xl mx-auto"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Badge */}
        <motion.div variants={item} className="inline-flex items-center gap-2 mb-6">
          <div
            className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-medium"
            style={{ color: 'var(--accent-light)' }}
          >
            <span
              className="w-2 h-2 rounded-full animate-pulse"
              style={{ background: 'var(--accent)' }}
            />
            Available for opportunities
          </div>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={item}
          className="text-5xl md:text-7xl lg:text-8xl font-black mb-4 leading-none"
        >
          <span className="gradient-text">{data.name.split(' ')[0]}</span>
          <br />
          <span style={{ color: 'var(--fg)' }}>{data.name.split(' ')[1]}</span>
        </motion.h1>

        {/* Animated role */}
        <motion.div
          variants={item}
          className="text-xl md:text-2xl font-semibold mb-6 h-10"
          style={{ color: 'var(--accent)' }}
        >
          <TypeAnimation
            sequence={[
              'Full-Stack Web Developer',
              2000,
              'MERN Stack Specialist',
              2000,
              'Next.js Engineer',
              2000,
              'React Developer',
              2000,
              'UI/UX Enthusiast',
              2000,
            ]}
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        {/* Summary */}
        <motion.p
          variants={item}
          className="text-base md:text-lg max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: 'var(--fg2)' }}
        >
          Building{' '}
          <span style={{ color: 'var(--fg)' }}>production-grade web applications</span> with modern
          tech. 93+ GitHub repos. 1+ year professional experience. CGPA 3.82/4.0.
        </motion.p>

        {/* CTA buttons */}
        <motion.div variants={item} className="flex flex-wrap gap-4 justify-center mb-12">
          <motion.a
            href={`mailto:${data.email}`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="btn-glow flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm transition-all"
            style={{
              background: 'var(--accent)',
              color: 'white',
              boxShadow: '0 0 20px var(--accent-glow)',
            }}
          >
            <Mail size={16} /> Hire Me
          </motion.a>
          <motion.a
            href={data.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-sm glass transition-all"
            style={{ color: 'var(--fg)' }}
          >
            <GitFork size={16} /> GitHub (93+ repos)
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          variants={item}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto"
        >
          {data.stats.map((s, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="glass rounded-xl p-4 text-center"
            >
              <div className="text-2xl mb-1">{s.icon}</div>
              <div className="text-2xl font-black" style={{ color: 'var(--accent)' }}>
                {s.value}
              </div>
              <div className="text-xs" style={{ color: 'var(--fg2)' }}>
                {s.label}
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Social icons */}
        <motion.div variants={item} className="flex justify-center gap-4 mt-10">
          {[
            { icon: GitFork, href: data.github, label: 'GitHub' },
            { icon: Link, href: data.linkedin, label: 'LinkedIn' },
            { icon: Mail, href: `mailto:${data.email}`, label: 'Email' },
          ].map(({ icon: Icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.2, rotate: 5 }}
              whileTap={{ scale: 0.9 }}
              className="p-3 glass rounded-xl transition-all"
              style={{ color: 'var(--fg2)' }}
              title={label}
            >
              <Icon size={20} />
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        style={{ color: 'var(--fg2)' }}
      >
        <ArrowDown size={20} />
      </motion.div>
    </section>
  );
}

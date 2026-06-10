'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { Briefcase, MapPin, Calendar, CheckCircle } from 'lucide-react';
import { data } from '../data/portfolio';

export default function Experience() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="experience" className="py-32 px-8" ref={ref}>
      <div className="max-w-4xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
            Where I've worked
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Work <span className="gradient-text">Experience</span>
          </h2>
        </motion.div>

        {data.experience.map((exp, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            {/* Timeline line */}
            <div
              className="absolute left-6 top-16 bottom-0 w-px"
              style={{ background: 'linear-gradient(to bottom, var(--accent), transparent)' }}
            />

            {/* Card */}
            <div className="glass rounded-2xl p-12 relative overflow-hidden">
              {/* Glow corner */}
              <div
                className="absolute top-0 right-0 w-64 h-64 rounded-full -translate-y-1/2 translate-x-1/2 opacity-10"
                style={{ background: 'var(--accent)' }}
              />

              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-start gap-4 mb-6">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(var(--accent-rgb), 0.15)', border: '1px solid var(--border)' }}
                >
                  <Briefcase size={20} style={{ color: 'var(--accent)' }} />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold" style={{ color: 'var(--fg)' }}>{exp.role}</h3>
                  <p className="text-lg font-semibold" style={{ color: 'var(--accent)' }}>{exp.company}</p>
                  <div className="flex flex-wrap gap-4 mt-2">
                    <span className="flex items-center gap-1 text-sm" style={{ color: 'var(--fg2)' }}>
                      <MapPin size={13} /> {exp.location}
                    </span>
                    <span className="flex items-center gap-1 text-sm" style={{ color: 'var(--fg2)' }}>
                      <Calendar size={13} /> {exp.period} · {exp.duration}
                    </span>
                  </div>
                </div>

                {/* Current badge */}
                <motion.div
                  animate={{ opacity: [0.7, 1, 0.7] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold self-start"
                  style={{ background: 'rgba(var(--accent-rgb), 0.15)', color: 'var(--accent-light)' }}
                >
                  <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--accent)' }} />
                  Current
                </motion.div>
              </div>

              {/* Bullets */}
              <div className="flex flex-col gap-3">
                {exp.bullets.map((b, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.08 }}
                    className="flex items-start gap-3"
                  >
                    <CheckCircle
                      size={16}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: 'var(--accent)' }}
                    />
                    <p className="text-sm leading-relaxed" style={{ color: 'var(--fg2)' }}>{b}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

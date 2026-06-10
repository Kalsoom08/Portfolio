'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import { data } from '../data/portfolio';

export default function Education() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="education" className="py-32 px-8" ref={ref}>
      <div className="max-w-5xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
            Learning journey
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Education & <span className="gradient-text">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Education card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="glass rounded-2xl p-10 relative overflow-hidden"
          >
            <div
              className="absolute -top-10 -right-10 w-40 h-40 rounded-full opacity-10"
              style={{ background: 'var(--accent)' }}
            />

            <div className="flex items-center gap-3 mb-6">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(var(--accent-rgb), 0.15)' }}
              >
                <GraduationCap size={22} style={{ color: 'var(--accent)' }} />
              </div>
              <div>
                <h3 className="font-bold text-lg" style={{ color: 'var(--fg)' }}>Academic Education</h3>
                <p className="text-xs" style={{ color: 'var(--fg2)' }}>Formal degree</p>
              </div>
            </div>

            <h4 className="text-xl font-bold mb-1" style={{ color: 'var(--fg)' }}>{data.education.degree}</h4>
            <p className="font-semibold mb-1" style={{ color: 'var(--accent)' }}>{data.education.university}</p>
            <p className="text-sm mb-4" style={{ color: 'var(--fg2)' }}>
              {data.education.period} · {data.education.semester}
            </p>

            {/* CGPA */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl mb-5"
              style={{ background: 'rgba(var(--accent-rgb), 0.1)', border: '1px solid var(--border)' }}
            >
              <span className="text-2xl font-black" style={{ color: 'var(--accent)' }}>{data.education.cgpa}</span>
              <span className="text-sm font-medium" style={{ color: 'var(--fg2)' }}>CGPA</span>
            </div>

            {/* Courses */}
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: 'var(--fg2)' }}>
                Relevant Courses
              </p>
              <div className="flex flex-wrap gap-2">
                {data.education.courses.map((c) => (
                  <span
                    key={c}
                    className="text-xs px-3 py-1.5 rounded-full glass font-medium"
                    style={{ color: 'var(--accent-light)' }}
                  >
                    {c}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex flex-col gap-3"
          >
            <div className="flex items-center gap-3 mb-2">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center"
                style={{ background: 'rgba(var(--accent-rgb), 0.15)' }}
              >
                <Award size={18} style={{ color: 'var(--accent)' }} />
              </div>
              <h3 className="font-bold text-lg" style={{ color: 'var(--fg)' }}>Certifications</h3>
            </div>

            {data.certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.08 }}
                whileHover={{ x: 6 }}
                className="glass rounded-xl p-4 flex items-center gap-4"
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                  style={{ background: 'rgba(var(--accent-rgb), 0.1)' }}
                >
                  <BookOpen size={14} style={{ color: 'var(--accent)' }} />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate" style={{ color: 'var(--fg)' }}>{cert.name}</p>
                  <p className="text-xs" style={{ color: 'var(--accent)' }}>{cert.issuer}</p>
                </div>
                <span
                  className="text-xs px-2 py-1 rounded-full flex-shrink-0"
                  style={{ background: 'rgba(var(--accent-rgb), 0.1)', color: 'var(--accent-light)' }}
                >
                  {cert.year}
                </span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { ExternalLink, GitFork } from 'lucide-react';
import { data } from '../data/portfolio';

function ProjectCard({ project, index, inView }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.23, 1, 0.32, 1] }}
      whileHover={{ y: -8 }}
      className="glass rounded-2xl overflow-hidden group cursor-pointer project-card"
      style={{ borderColor: 'var(--border)' }}
    >
      {/* Top accent bar */}
      <div className="h-1 w-full" style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }} />

      {/* Card body */}
      <div className="p-12 flex flex-col h-full">
        {/* Icon + title */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <div
              className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
              style={{ background: `${project.color}15`, border: `1px solid ${project.color}30` }}
            >
              {project.icon}
            </div>
            <div>
              <h3 className="font-bold text-base" style={{ color: 'var(--fg)' }}>{project.name}</h3>
              <p className="text-xs font-medium" style={{ color: project.color }}>{project.subtitle}</p>
            </div>
          </div>
          {project.url !== '#' && (
            <motion.a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.1 }}
              className="p-2 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
              style={{ background: `${project.color}20`, color: project.color }}
            >
              <ExternalLink size={14} />
            </motion.a>
          )}
        </div>

        {/* Description */}
        <p className="text-sm leading-relaxed mb-5 flex-1" style={{ color: 'var(--fg2)' }}>
          {project.description}
        </p>

        {/* Stack tags */}
        <div className="flex flex-wrap gap-2">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="text-xs px-2.5 py-1 rounded-full font-medium"
              style={{
                background: `${project.color}12`,
                color: project.color,
                border: `1px solid ${project.color}25`,
              }}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      {/* Hover glow overlay */}
      <motion.div
        className="absolute inset-0 rounded-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        style={{ background: `radial-gradient(ellipse at center, ${project.color}08, transparent)` }}
      />
    </motion.div>
  );
}

export default function Projects() {
  const [ref, inView] = useInView({ threshold: 0.05, triggerOnce: true });

  return (
    <section id="projects" className="py-32 px-8" ref={ref}>
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-sm font-semibold tracking-widest uppercase mb-3" style={{ color: 'var(--accent)' }}>
            What I've built
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="mt-4 max-w-xl mx-auto text-sm" style={{ color: 'var(--fg2)' }}>
            Production applications built for real clients, each solving a specific business problem.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {data.projects.map((project, i) => (
            <ProjectCard key={project.name} project={project} index={i} inView={inView} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.7 }}
          className="text-center mt-12"
        >
          <motion.a
            href={data.github}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl glass font-semibold text-sm transition-all"
            style={{ color: 'var(--accent)' }}
          >
            <GitFork size={18} /> View all 93+ repositories on GitHub
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

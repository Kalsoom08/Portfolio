'use client';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import { data } from '../data/portfolio';

const skillLevels = {
  'React.js': 92,
  'Next.js': 88,
  'HTML5': 95,
  'CSS3': 92,
  'JavaScript (ES6+)': 88,
  'Tailwind CSS': 90,
  'Bootstrap': 85,
  'Node.js': 85,
  'Express.js': 83,
  'RESTful API': 87,
  'JWT Auth': 82,
  'Firebase': 75,
  'MongoDB': 85,
  'Mongoose': 83,
  'MySQL': 72,
  'Schema Design': 80,
  'CRUD Operations': 90,
  'Git': 90,
  'GitHub': 90,
  'Postman': 82,
  'VS Code': 95,
  'Figma': 70,
  'Framer': 65,
  'Canva': 80,
  'Vercel': 88,
  'Netlify': 85,
  'cPanel': 75,
};

const categoryIcons = {
  Frontend: '🎨',
  Backend: '⚙️',
  Database: '🗄️',
  Tools: '🛠️',
  Deployment: '🚀',
};

export default function Skills() {
  const [ref, inView] = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section
      id="skills"
      className="py-24 md:py-32 px-4 sm:px-6 lg:px-8"
      ref={ref}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p
            className="text-sm font-semibold tracking-widest uppercase mb-3"
            style={{ color: 'var(--accent)' }}
          >
            What I work with
          </p>
          <h2 className="text-4xl md:text-5xl font-black">
            Technical <span className="gradient-text">Skills</span>
          </h2>
        </motion.div>

        {/* Skill categories */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {Object.entries(data.skills).map(([category, skills], catIdx) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: catIdx * 0.1 }}
              whileHover={{ y: -4 }}
              className="glass rounded-2xl p-6 md:p-7 min-w-0"
            >
              {/* Category header */}
              <div className="flex items-center gap-3 mb-6">
                <span className="text-2xl">{categoryIcons[category]}</span>
                <h3
                  className="font-bold text-lg"
                  style={{ color: 'var(--fg)' }}
                >
                  {category}
                </h3>
              </div>

              {/* Skills list */}
              <div className="flex flex-col gap-4">
                {skills.map((skill, i) => (
                  <div key={skill} className="w-full">
                    <div className="flex justify-between items-center mb-2">
                      <span
                        className="text-sm font-medium truncate pr-2"
                        style={{ color: 'var(--fg2)' }}
                      >
                        {skill}
                      </span>
                      <span
                        className="text-xs font-semibold flex-shrink-0"
                        style={{ color: 'var(--accent)' }}
                      >
                        {skillLevels[skill] || 80}%
                      </span>
                    </div>
                    <div className="skill-bar">
                      <motion.div
                        className="skill-bar-fill"
                        initial={{ scaleX: 0 }}
                        animate={
                          inView
                            ? { scaleX: (skillLevels[skill] || 80) / 100 }
                            : {}
                        }
                        transition={{
                          duration: 1,
                          delay: catIdx * 0.1 + i * 0.06,
                          ease: [0.23, 1, 0.32, 1],
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Floating tag cloud */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="mt-12 flex flex-wrap gap-2 md:gap-3 justify-center"
        >
          {Object.values(data.skills)
            .flat()
            .map((skill, i) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.5 + i * 0.02 }}
                whileHover={{ scale: 1.1, y: -2 }}
                className="px-3 py-1.5 rounded-full text-xs font-semibold glass cursor-default"
                style={{ color: 'var(--accent-light)' }}
              >
                {skill}
              </motion.span>
            ))}
        </motion.div>
      </div>
    </section>
  );
}
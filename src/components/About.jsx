import { useState } from 'react';
import { motion } from 'framer-motion';

const skillGroups = [
  {
    label: 'Backend',
    items: ['C#', '.NET 9/10', 'ASP.NET Core Web API', 'Entity Framework Core', 'REST APIs', 'Node.js', 'Express', 'FastAPI'],
  },
  {
    label: 'Frontend',
    items: ['Angular', 'TypeScript', 'RxJS', 'NgRx', 'React', 'JavaScript', 'HTML/CSS', 'Tailwind CSS'],
  },
  {
    label: 'Database',
    items: ['PostgreSQL', 'Stored procedures', 'Query optimisation', 'MySQL', 'MongoDB'],
  },
  {
    label: 'DevOps & Tools',
    items: ['Azure DevOps', 'CI/CD pipelines', 'Git', 'GitHub', 'Vercel'],
  },
  {
    label: 'Practices',
    items: ['Unit testing', 'Scrum', 'Code reviews', 'Production support', 'HubSpot integration'],
  },
];

const About = ({ darkMode }) => {
  const [tab, setTab] = useState('about'); // mobile tabs
  const cardBase = darkMode
    ? 'bg-gray-800/70 border-gray-700 text-gray-100'
    : 'bg-white border-gray-200 text-gray-800';

  return (
    <section id="about" className="py-16 md:py-20">
      <motion.div
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-6xl px-4"
      >
        <h2 className="text-3xl font-bold mb-4 flex items-center dark:text-white">
          About Me
        </h2>

        {/* Mobile tabs */}
        <div className="md:hidden mb-6 flex gap-2">
          {['about', 'skills'].map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition
                ${tab === t
                  ? 'bg-purple-600 text-white'
                  : darkMode ? 'bg-gray-800 text-gray-200' : 'bg-gray-100 text-gray-700'}
              `}
            >
              {t === 'about' ? 'About' : 'Skills'}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 gap-10 items-start">
          {/* Left: ABOUT content */}
          <div className={`${tab === 'about' ? 'block' : 'hidden md:block'}`}>
            <div className={`rounded-2xl border p-5 ${cardBase}`}>
              <p className="leading-relaxed mb-5">
                I'm a full stack software engineer with ~2 years of hands-on experience building
                production software with .NET, Angular and PostgreSQL.
              </p>

              <p className="leading-relaxed mb-5">
                For the last 15 months I've worked on Uconia, a construction-planning SaaS used by
                ~900 people across Ireland, as part of an Ireland-headquartered product team. I own
                features end to end, from requirements and design discussions to production: the
                Weekly Work Plan, a secure HubSpot chatbot rollout, and the Daily Breakdown feature.
              </p>

              <p className="leading-relaxed mb-5">
                I care about performance and reliability. I cut Weekly Work Plan load time by over
                50% by optimising APIs and stored procedures, and I've resolved 50+ production
                issues across the stack. I work daily with product owners, designers and DevOps in
                Ireland through standups, demos, PR reviews and Azure DevOps pipelines.
              </p>

              <p className="leading-relaxed">
                BS Software Engineering, Hazara University · CGPA 3.91/4.00 (4th in batch).
              </p>
            </div>
          </div>

          {/* Right: SKILLS */}
          <div className={`${tab === 'skills' ? 'block' : 'hidden md:block'}`}>
            <div className="md:sticky md:top-24">
              <div className={`rounded-2xl border p-5 ${cardBase}`}>
                <h3 className={`text-xl font-semibold mb-4 ${darkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                  Skills
                </h3>

                <div className="space-y-4">
                  {skillGroups.map(group => (
                    <div key={group.label}>
                      <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${darkMode ? 'text-purple-300' : 'text-purple-700'}`}>
                        {group.label}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {group.items.map(skill => (
                          <motion.span
                            key={skill}
                            whileHover={{ scale: 1.05 }}
                            className={`px-3 py-1.5 rounded-full text-sm shadow-sm
                              ${darkMode ? 'bg-gray-700 text-gray-100' : 'bg-gray-200 text-gray-800'}`}
                          >
                            {skill}
                          </motion.span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
};

export default About;

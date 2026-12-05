import { motion } from 'framer-motion';

const roles = [
  {
    title: 'Associate Software Engineer (Full Stack)',
    company: 'Tetra Technology (Gagamuller Technologies), Ireland-headquartered',
    place: 'Islamabad · Onsite',
    dates: 'Mar 2026 – Present',
    summary: 'Uconia, a construction-planning SaaS used by ~900 people across Ireland.',
    points: [
      "Built core parts of the Weekly Work Plan, the product's main planning workflow: readiness checklists, a backlog of ready work, and committing it to the weekly plan under licence and role-based access control.",
      'Led a secure HubSpot chatbot rollout for ~900 users: isolated the chatbot on its own subdomain via iframe so the vendor could not read auth tokens, and built a signed identity-verification endpoint to stop impersonation.',
      'Owned the Daily Breakdown feature end to end (.NET Web API, Angular, PostgreSQL): day-by-day progress for each work item, with plan-vs-actual views across 3 planning screens.',
      'Cut Weekly Work Plan load time by over 50% for 5,000 work items by optimising APIs and PostgreSQL stored procedures; resolved 50+ production issues.',
      'Delivered workflow automations, bulk copy of work items, a location-based plan view and a planning dashboard; shipped through Azure DevOps pipelines with PR reviews and unit tests.',
    ],
    tech: ['C#', '.NET 9/10', 'ASP.NET Core', 'EF Core', 'Angular', 'RxJS', 'NgRx', 'PostgreSQL', 'Azure DevOps'],
  },
  {
    title: 'Full Stack Developer Intern (PSEB Internship Program)',
    company: 'Tetra Technology (Gagamuller Technologies)',
    place: 'Islamabad · Onsite',
    dates: 'Oct 2025 – Mar 2026',
    points: [
      "Delivered the product's full rebrand to Uconia single-handedly across the Angular frontend.",
      'Delivered features and bug fixes on the .NET and Angular stack in a Scrum team; offered a full-time role at the end of the internship.',
    ],
    tech: ['Angular', 'TypeScript', '.NET', 'PostgreSQL'],
  },
  {
    title: 'Backend Developer Intern',
    company: 'Soplex Technologies',
    place: 'Remote',
    dates: 'Jul 2025 – Sep 2025',
    points: ['Built and tested REST APIs with Node.js, Express.js and MongoDB, including database operations and server-side logic.'],
    tech: ['Node.js', 'Express', 'MongoDB'],
  },
  {
    title: 'Frontend Development Intern',
    company: 'DevRex Technologies',
    place: 'Remote',
    dates: 'Sep 2024 – Nov 2024',
    points: ['Built responsive React UI components with Tailwind CSS from Figma designs.'],
    tech: ['React', 'JavaScript', 'Tailwind CSS'],
  },
];

const Experience = ({ darkMode }) => {
  const card = darkMode ? 'bg-gray-800/70 border-gray-700' : 'bg-white border-gray-200';
  const muted = darkMode ? 'text-gray-400' : 'text-gray-500';
  const body = darkMode ? 'text-gray-300' : 'text-gray-700';

  return (
    <section id="experience" className="py-16 md:py-20">
      <div className="mx-auto max-w-4xl px-4">
        <motion.h2
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl font-bold mb-10"
        >
          Experience
        </motion.h2>

        <ol className={`relative border-l-2 ${darkMode ? 'border-gray-700' : 'border-gray-200'} ml-2 space-y-8`}>
          {roles.map((role, i) => (
            <motion.li
              key={role.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="pl-6 relative"
            >
              <span
                className={`absolute -left-[9px] top-6 h-4 w-4 rounded-full border-2 ${
                  i === 0 ? 'bg-purple-500 border-purple-500' : darkMode ? 'bg-gray-900 border-gray-500' : 'bg-white border-gray-400'
                }`}
              />
              <div className={`rounded-2xl border p-5 ${card}`}>
                <div className="flex flex-wrap justify-between gap-x-4 gap-y-1">
                  <h3 className="text-lg font-semibold">{role.title}</h3>
                  <span className={`text-sm whitespace-nowrap ${muted}`}>{role.dates}</span>
                </div>
                <p className={`text-sm mb-3 ${muted}`}>
                  {role.company} · {role.place}
                </p>
                {role.summary && <p className={`text-sm italic mb-3 ${body}`}>{role.summary}</p>}
                <ul className="list-disc pl-5 space-y-1.5 mb-4">
                  {role.points.map(point => (
                    <li key={point} className={`text-sm leading-relaxed ${body}`}>
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-2">
                  {role.tech.map(t => (
                    <span
                      key={t}
                      className={`px-3 py-1 rounded-full text-xs font-medium ${
                        darkMode ? 'bg-gray-700 text-purple-300' : 'bg-purple-100 text-purple-800'
                      }`}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default Experience;

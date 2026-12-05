import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiTwitter, FiMail, FiDownload } from 'react-icons/fi';

const Hero = ({ darkMode }) => {
  const socialLinks = [
    { icon: <FiGithub />, url: 'https://github.com/Hafsapervez' },
    { icon: <FiLinkedin />, url: 'https://www.linkedin.com/in/hafza-pervez-3210402a6/' },
    { icon: <FiTwitter />, url: 'https://twitter.com/hafsaaapervez' },
    { icon: <FiMail />, url: 'mailto:hafsapervez203@gmail.com' },
  ];

  return (
    <section id="home" className="relative min-h-[80vh] flex flex-col items-center justify-center text-center overflow-visible">
      <div className="text-center max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Hi, I'm <span className="text-purple-500">Hafza Pervez</span>
          </h1>

          <h2 className="text-xl md:text-2xl mb-3 text-gray-500 dark:text-gray-400">
            Full Stack Software Engineer
          </h2>
          <p className="text-base md:text-lg mb-8 font-medium text-purple-400">
            .NET · Angular · PostgreSQL
          </p>

          <p className="text-lg mb-12 max-w-2xl mx-auto leading-relaxed">
            I build production web applications end to end, from APIs and databases to Angular
            frontends. For the last 15 months I've worked on Uconia, a construction-planning SaaS
            used by ~900 people across Ireland.
          </p>
          
          <div className="flex justify-center gap-6 mb-10">
            {socialLinks.map((link, index) => (
              <motion.a
                key={index}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -5, color: '#8B5CF6' }}
                className="text-2xl p-2 rounded-full hover:bg-gray-700 dark:hover:bg-gray-200 transition-colors"
              >
                {link.icon}
              </motion.a>
            ))}
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            <motion.a
              href="#experience"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-8 py-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white rounded-full font-medium shadow-lg"
            >
              View My Work
            </motion.a>
            <motion.a
              href="/documents/Hafza_Pervez_CV.pdf"
              download="Hafza_Pervez_CV.pdf"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-medium border border-purple-500 text-purple-400 hover:bg-purple-500/10"
            >
              <FiDownload /> Download CV
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
import ProjectCard from './ProjectCard';
import { motion } from 'framer-motion';


const Projects = ({ darkMode }) => {
  const projects = [
    {
      id: 1,
      title: "AI-Powered Fake News Detection System (Final Year Project)",
      description: "Machine learning model combined with RAG that classifies news as real or fake with 92% accuracy on our test set, gives a confidence score and cites credible sources. FastAPI backend with a React dashboard for analysis.",
      video: '/Images/project 1/demo.mp4',
      tech: ["Python", "FastAPI", "NLP", "RAG", "scikit-learn", "React"],
      codeUrl: "https://github.com/Hafsapervez/AI-Based-Fake-News-Detection-System",
      liveUrl: null,
      features: [
        "True/False verdict with a confidence score and source citations",
        "Voice input and text-to-speech for visually impaired users",
        "Highest marks in the Software Engineering batch"
      ]
    },
    {
      id: 3,
      title: "FoodNow - Food Delivery App",
      description: "Full stack food ordering platform with multi-restaurant menus, a dynamic cart, Stripe payments and order tracking.",
      video: '/Images/project 3/demo1.mp4',
      tech: ["React", "Node.js", "Express", "MongoDB", "Stripe API", "Tailwind CSS"],
      codeUrl: "https://github.com/Hafsapervez/food-delivery-app",
      liveUrl: "https://food-delivery-app-ten-black.vercel.app",
      features: [
        "Stripe checkout and order tracking",
        "Multi-restaurant support",
        "Login and registration"
      ]
    },
    {
      id: 4,
      title: "NewsMonkey - News Aggregator",
      description: "React news app built on the News API, with category filtering.",
      video:'/Images/project 4/demo.mp4',
      tech: ["React", "News API", "Tailwind CSS"],
      codeUrl: "https://github.com/Hafsapervez/NewsApp",
      liveUrl: null,
      features: [
        "Multiple news categories",
        "Live data from the News API",
        "Responsive layout"
      ]
    },
    {
      id: 2,
      title: "TextUtils - Text Processing Tool",
      description: "React utility for quick text editing: case conversion, cleanup, word count and reading time, with dark mode.",
      video:'/Images/Project 2/demo.mp4',
      tech: ["React", "JavaScript", "Tailwind CSS"],
      codeUrl: "https://github.com/Hafsapervez/textutils",
      liveUrl: null,
      features: [
        "Case conversion and text cleanup",
        "Word count and reading time",
        "Dark/light mode"
      ]
    }
  ];

  return (
    <section id="projects" className="py-20">
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-center">
            <span className="text-purple-500">Personal</span> Projects
          </h2>
          <p className="text-lg mb-12 max-w-3xl mx-auto text-center">
            Projects I built outside work, from an AI final year project to full stack web apps.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <ProjectCard 
              key={project.id}
              project={project}
              darkMode={darkMode}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
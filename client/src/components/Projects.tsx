import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import { FaExternalLinkAlt, FaGithub } from "react-icons/fa";
import { gradientText, glassEffect } from "@/lib/utils";

export default function Projects() {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLElement>(null);

  // Projects data
  const projects = [
  {
    "title": "Paisa",
    "description": "Expense tracking with reviewable drafts, budgets and separate currency totals.",
    "detailedDescription": "Personal web product with an Android web-app wrapper. Assisted entries remain editable before saving.",
    "image": "paisa.webp",
    "technologies": [
      "Next.js",
      "TypeScript",
      "PostgreSQL"
    ],
    "demoLink": "https://expense-tracker-dun-iota-50.vercel.app",
    "githubLink": null,
    "gradient": "primary"
  },
  {
    "title": "Digital Drift",
    "description": "A publishing app with Google and email sign-in, persistent sessions and author-owned posts. The preview shows the redesigned sign-in page.",
    "detailedDescription": "An Express application with PostgreSQL-backed identity and ownership checks.",
    "image": "drift-sign-in.webp",
    "technologies": [
      "Node.js",
      "Express",
      "EJS",
      "PostgreSQL"
    ],
    "demoLink": "https://digitaldrift-mu.vercel.app/auth/login",
    "githubLink": "https://github.com/Antagonist01/DigitalDrift_V1.000.0",
    "gradient": "secondary"
  },
  {
    "title": "CO₂e Entry Interface",
    "description": "A web-interface prototype for Scope 1, 2 and 3 emissions inputs.",
    "detailedDescription": "An earlier HTML and CSS exploration of data-entry forms, not an account-backed emissions reporting service.",
    "image": "co2-interface.webp",
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "demoLink": "https://antagonist01.github.io/Prototype-CO2e-Tracker/scope1.html",
    "githubLink": "https://github.com/Antagonist01/Prototype-CO2e-Tracker",
    "gradient": "primary"
  },
  {
    "title": "Drum Kit",
    "description": "A small JavaScript experiment with playable drum sounds.",
    "detailedDescription": "A browser interaction exercise using illustrated keys and audio playback.",
    "image": "drum-kit.webp",
    "technologies": [
      "HTML",
      "CSS",
      "JavaScript"
    ],
    "demoLink": "https://antagonist01.github.io/DrumKit/",
    "githubLink": "https://github.com/Antagonist01/DrumKit",
    "gradient": "secondary"
  }
];

  // Animate when section comes into view
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          controls.start("visible");
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, [controls]);

  // Animation variants
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section ref={sectionRef} id="projects" className="py-20 relative">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          animate={controls}
          variants={sectionVariants}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-2">
            Featured <span className="text-accent">Projects</span>
          </motion.h2>
          <motion.div variants={itemVariants} className="w-20 h-1 bg-accent mx-auto rounded-full" />
          <motion.p variants={itemVariants} className="max-w-2xl mx-auto mt-4 opacity-80">
            Here are some of my recent projects showcasing my technical skills and problem-solving abilities
          </motion.p>
        </motion.div>
        
        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          initial="hidden"
          animate={controls}
          variants={sectionVariants}
        >
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className={`${glassEffect()} rounded-xl overflow-hidden transition-all duration-300 hover:shadow-lg transform hover:scale-102`}
              whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
            >
              <div className="relative overflow-hidden h-48">
                <motion.img 
                  src={import.meta.env.BASE_URL + "previews/" + project.image}
                  alt={project.title} 
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 text-gray-900 dark:text-gray-100">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-700 dark:text-gray-300 mb-4">
                  {project.description}
                </p>
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                  {project.detailedDescription}
                </p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex} 
                      className="px-3 py-1.5 bg-accent/10 rounded-full text-sm font-semibold text-gray-900 dark:text-gray-100"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex justify-between">
                  <a target="_blank" rel="noopener noreferrer" href={project.demoLink} className="text-sm font-medium text-accent hover:underline">
                    <FaExternalLinkAlt className="inline mr-1" /> Live Demo
                  </a>
                  {project.githubLink && <a target="_blank" rel="noopener noreferrer" href={project.githubLink} className="text-sm font-medium text-accent hover:underline">
                    <FaGithub className="inline mr-1" /> GitHub
                  </a>}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
        
        {/* View All Projects Button */}
        <motion.div 
          className="text-center mt-12"
          variants={itemVariants}
        >
          <motion.a
            href="https://antagonist01.github.io/shivam-dwivedi-portfolio/#work"
            className="px-6 py-3 rounded-lg border-2 border-accent font-medium hover:bg-accent hover:text-white transition-all duration-300 inline-block"
            whileHover={{ scale: 1.05 }}
          >
            View All Projects <svg className="inline-block ml-2 w-4 h-4" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}

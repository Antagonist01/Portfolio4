import { motion, useAnimation } from "framer-motion";
import { useEffect, useRef } from "react";
import { gradientText } from "@/lib/utils";
import { glassEffect } from "@/lib/utils";

export default function Experience() {
  const controls = useAnimation();
  const sectionRef = useRef<HTMLElement>(null);

  // Experience data
  const experiences = [
  {
    "period": "Jul 2026 – Present",
    "position": "Automation & Integration Engineer",
    "company": "Gamerun.ai",
    "description": "UAT, cross-platform validation, operational automation and internal reporting.",
    "detailedDescription": "• Validate workflows and identify defects before release\n• Apply automation and AI-assisted workflows to manual operations\n• Turn operational metrics into useful reports",
    "technologies": [
      "UAT",
      "Automation",
      "Data validation"
    ],
    "current": true
  },
  {
    "period": "Jul 2024 – Jul 2026",
    "position": "Associate Programmer",
    "company": "RMX JOSS",
    "description": "Python applications, enterprise operations and sustainability reporting.",
    "detailedDescription": "• Modernised a legacy GateMR application in Python\n• Built carbon-emissions workflows using Python, Tkinter and MS SQL\n• Connected Google Sheets to Power BI for weekly reporting\n• Supported SAP Business One queries",
    "technologies": [
      "Python",
      "SQL",
      "Power BI",
      "SAP Business One"
    ],
    "current": false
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
    <section 
      ref={sectionRef} 
      id="experience" 
      className="py-20 bg-gray-50 dark:bg-gray-900 relative"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          className="text-center mb-12"
          initial="hidden"
          animate={controls}
          variants={sectionVariants}
        >
          <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-2">
            Work <span className="text-accent">Experience</span>
          </motion.h2>
          <motion.div variants={itemVariants} className="w-20 h-1 bg-accent mx-auto rounded-full" />
          <motion.p variants={itemVariants} className="max-w-2xl mx-auto mt-4 text-foreground">
            My professional journey and work history
          </motion.p>
        </motion.div>
        
        {/* Experience Items */}
        <motion.div 
          className="max-w-4xl mx-auto space-y-8"
          initial="hidden"
          animate={controls}
          variants={sectionVariants}
        >
          {experiences.map((exp, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
            >
              <motion.div
                className={`${glassEffect()} p-6 rounded-xl transition-all duration-300 hover:shadow-lg`}
                whileHover={{ scale: 1.02, boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)" }}
              >
                <span className="text-sm text-accent font-medium">{exp.period}</span>
                <h3 className="text-xl font-bold mb-1 text-foreground">{exp.position}</h3>
                <h4 className="text-md mb-4 text-foreground">{exp.company}</h4>
                <p className="text-sm mb-4 text-foreground">
                  {exp.description}
                </p>
                <div className="text-sm mb-4 whitespace-pre-line text-foreground">
                  {exp.detailedDescription}
                </div>
                <div className="flex flex-wrap gap-2">
                  {exp.technologies.map((tech, techIndex) => (
                    <span 
                      key={techIndex} 
                      className="px-2 py-1 bg-accent/10 rounded-full text-xs font-medium text-accent"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

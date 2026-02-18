import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';

export const Experience: React.FC = () => {
  const experiences = [
    {
      role: "Founder & Automation Architect",
      company: "JAT Systems / Subswala",
      period: "2023 - Present",
      location: "Remote",
      description: "Leading the architectural design of scalable business automation systems. Managing content strategy and technical documentation for digital literacy initiatives."
    },
    {
      role: "Founder & Lead Developer",
      company: "GeariX Elite Parts",
      period: "2024 - Present",
      location: "Chattogram / Remote",
      description: "Established a high-performance automotive e-commerce brand. Directed the development of multi-platform web storefronts and social commerce integration."
    },
    {
      role: "Freelance Web Developer",
      company: "Self-Employed",
      period: "2022 - 2023",
      location: "Remote",
      description: "Provided bespoke web development and consultancy for diverse clients, including Ashabori Jewelry, focusing on UI/UX optimization and platform scalability."
    }
  ];

  return (
    <section id="experience" className="py-24 bg-white dark:bg-slate-950 relative overflow-hidden transition-colors duration-300">
       <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 right-0 w-72 h-72 bg-purple-500/5 blur-[100px] rounded-full" />
        <div className="absolute bottom-1/4 left-0 w-72 h-72 bg-cyan-500/5 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-cyan-600 dark:text-cyan-500 uppercase mb-2">Career Path</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Professional Experience</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative border-l-2 border-slate-200 dark:border-slate-800 ml-3 md:ml-6 space-y-12 pl-8 md:pl-12 py-4">
            {experiences.map((exp, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="relative group"
              >
                {/* Timeline Dot */}
                <span className="absolute -left-[41px] md:-left-[59px] top-0 bg-white dark:bg-slate-900 border-2 border-cyan-500 rounded-full p-2 shadow-sm group-hover:scale-110 transition-transform duration-300">
                  <Briefcase className="w-5 h-5 md:w-6 md:h-6 text-cyan-600 dark:text-cyan-400" />
                </span>

                <div className="bg-slate-50 dark:bg-slate-900/50 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 md:p-8 hover:border-cyan-500/30 transition-all shadow-sm hover:shadow-md">
                  <div className="flex flex-col md:flex-row md:items-center justify-between mb-4 gap-2">
                    <div>
                      <h4 className="text-xl font-bold text-slate-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                        {exp.role}
                      </h4>
                      <h5 className="text-lg font-medium text-slate-700 dark:text-slate-300">
                        {exp.company}
                      </h5>
                    </div>
                    <div className="flex flex-col items-start md:items-end text-sm text-slate-500 dark:text-slate-500 space-y-1">
                      <div className="flex items-center gap-1.5">
                         <Calendar className="w-4 h-4" />
                         <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                         <MapPin className="w-4 h-4" />
                         <span>{exp.location}</span>
                      </div>
                    </div>
                  </div>
                  <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
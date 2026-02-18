import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, School, BookOpen, Lightbulb, TrendingUp, Cpu } from 'lucide-react';

export const Education: React.FC = () => {
  const academics = [
    {
      school: "Bangladesh Nou Bahini College",
      degree: "Higher Secondary Certificate (HSC)",
      description: "Advanced studies in Science, building a strong foundation in analytical thinking and problem-solving.",
      icon: <School className="w-6 h-6 text-cyan-500 dark:text-cyan-400" />,
      year: "College"
    },
    {
      school: "Housing & Settlement Public School, Chattogram",
      degree: "Secondary School Certificate (SSC)",
      description: "Completed with excellence. Developed early leadership skills and interest in technology.",
      icon: <GraduationCap className="w-6 h-6 text-purple-500 dark:text-purple-400" />,
      year: "School"
    }
  ];

  const selfLearning = [
    {
      title: "AI & Automation",
      desc: "Mastering LLMs, Agentic Workflows, and Python for business automation.",
      icon: <Cpu className="w-5 h-5 text-cyan-600 dark:text-cyan-300" />
    },
    {
      title: "Financial Markets",
      desc: "Deep dive into Trading Psychology, Technical Analysis, and Global Economics.",
      icon: <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-300" />
    },
    {
      title: "Digital Business",
      desc: "Self-taught strategies in E-commerce, Dropshipping, and Brand Building.",
      icon: <Lightbulb className="w-5 h-5 text-yellow-600 dark:text-yellow-300" />
    }
  ];

  return (
    <section id="education" className="py-24 bg-slate-50 dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-cyan-600 dark:text-cyan-500 uppercase mb-2">Knowledge Base</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Education & Growth</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Formal Education */}
          <div className="space-y-8">
            <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <BookOpen className="w-6 h-6 text-purple-600 dark:text-purple-400" /> Academic Journey
            </h4>
            <div className="relative border-l-2 border-slate-300 dark:border-slate-700 ml-3 space-y-12 pl-8 py-2">
              {academics.map((item, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.2 }}
                  className="relative"
                >
                  <span className="absolute -left-[41px] top-0 bg-slate-50 dark:bg-slate-900 border-2 border-cyan-500 rounded-full p-2 shadow-sm">
                    {item.icon}
                  </span>
                  <h5 className="text-xl font-bold text-slate-900 dark:text-white">{item.school}</h5>
                  <p className="text-cyan-700 dark:text-cyan-400 text-sm mb-2 font-mono">{item.degree}</p>
                  <p className="text-slate-600 dark:text-slate-400">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Self Learning */}
          <div>
            <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-6 flex items-center gap-3">
              <Lightbulb className="w-6 h-6 text-yellow-500 dark:text-yellow-400" /> Self-Directed Evolution
            </h4>
            <div className="grid grid-cols-1 gap-4">
              {selfLearning.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  whileHover={{ scale: 1.02 }}
                  className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 p-6 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors group shadow-md"
                >
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-lg bg-slate-100 dark:bg-slate-900 group-hover:bg-slate-200 dark:group-hover:bg-slate-800 transition-colors border border-slate-200 dark:border-slate-700">
                      {item.icon}
                    </div>
                    <div>
                      <h5 className="text-lg font-bold text-slate-900 dark:text-white mb-1 group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">{item.title}</h5>
                      <p className="text-slate-600 dark:text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="mt-8 p-6 bg-gradient-to-r from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 rounded-xl border border-slate-200 dark:border-slate-700/50 shadow-inner">
               <p className="text-slate-700 dark:text-slate-300 italic text-sm">
                 "Formal education will make you a living; self-education will make you a fortune."
               </p>
               <p className="text-right text-cyan-700 dark:text-cyan-500 text-xs mt-2 font-bold">— Jim Rohn</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
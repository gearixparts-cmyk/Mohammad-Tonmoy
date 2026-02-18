import React from 'react';
import { motion } from 'framer-motion';
import { TrendingUp, ShoppingBag, Code, Users, Cpu, Globe } from 'lucide-react';

const skillCategories = [
  {
    title: "Business & Market",
    icon: <TrendingUp className="w-6 h-6 text-green-500 dark:text-green-400" />,
    skills: ["Trading Basics", "Investment Strategies", "Stock Analysis", "Market Research", "Risk Management"],
    color: "group-hover:border-green-500/50"
  },
  {
    title: "Digital Business",
    icon: <ShoppingBag className="w-6 h-6 text-purple-500 dark:text-purple-400" />,
    skills: ["E-commerce", "Dropshipping", "Digital Products", "Meta Ads", "Brand Strategy"],
    color: "group-hover:border-purple-500/50"
  },
  {
    title: "AI & Web Dev",
    icon: <Code className="w-6 h-6 text-cyan-500 dark:text-cyan-400" />,
    skills: ["AI Tools Integration", "Nano Bana & Replit", "Wix & Framer", "React & Node.js", "Automation workflows"],
    color: "group-hover:border-cyan-500/50"
  },
  {
    title: "Soft Skills & Leadership",
    icon: <Users className="w-6 h-6 text-yellow-500 dark:text-yellow-400" />,
    skills: ["Team Management", "Public Speaking", "Strategic Planning", "Communication", "Mentoring"],
    color: "group-hover:border-yellow-500/50"
  }
];

export const Skills: React.FC = () => {
  return (
    <section id="skills" className="py-24 bg-slate-50 dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
      {/* Background Elements */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-cyan-200/20 dark:bg-cyan-900/10 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
           <h2 className="text-sm font-bold tracking-widest text-cyan-600 dark:text-cyan-500 uppercase mb-2">Capabilities</h2>
           <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Technical & Strategic Arsenal</h3>
           <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto">
             A hybrid blend of business acumen and technical proficiency designed to scale modern enterprises.
           </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className={`bg-white dark:bg-slate-800/40 backdrop-blur-md border border-slate-200 dark:border-slate-700 rounded-2xl p-8 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-all duration-300 shadow-md hover:shadow-xl hover:-translate-y-1 group ${category.color}`}
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-700 transition-colors shadow-sm">
                  {category.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white">{category.title}</h4>
              </div>

              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, sIdx) => (
                  <motion.span
                    key={sIdx}
                    whileHover={{ scale: 1.05 }}
                    className="px-4 py-2 bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-700/50 rounded-full text-slate-700 dark:text-slate-300 text-sm font-medium cursor-default hover:text-cyan-600 dark:hover:text-cyan-300 hover:border-cyan-500/30 transition-all shadow-sm"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
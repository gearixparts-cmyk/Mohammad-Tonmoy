import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Users, TrendingUp, BookOpen, Terminal, Activity } from 'lucide-react';

export const About: React.FC = () => {
  const cards = [
    { icon: <Brain className="w-6 h-6 text-purple-500 dark:text-purple-400" />, title: "Futuristic Mindset", desc: "Always thinking ahead, integrating AI to solve tomorrow's problems today." },
    { icon: <Users className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />, title: "Leadership", desc: "Experienced in managing diverse teams and fostering a culture of innovation." },
    { icon: <TrendingUp className="w-6 h-6 text-green-600 dark:text-green-400" />, title: "Business Growth", desc: "Scalable system architecture that drives efficiency and profit." },
    { icon: <BookOpen className="w-6 h-6 text-yellow-500 dark:text-yellow-400" />, title: "Continuous Learning", desc: "Daily journaling and disciplined study of emerging technologies." },
  ];

  return (
    <section id="about" className="py-24 bg-white dark:bg-slate-900 relative overflow-hidden transition-colors duration-300">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-cyan-200/20 dark:bg-cyan-900/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/4 h-full bg-purple-200/20 dark:bg-purple-900/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-cyan-600 dark:text-cyan-500 uppercase mb-2">Who I Am</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white">The Architect of Automation</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto mt-6 rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Bio Text */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-lg text-slate-600 dark:text-slate-300 leading-relaxed"
          >
            <p>
              I am <strong className="text-slate-900 dark:text-white">MD. Jahidul Alam Tonmoy</strong>, a visionary technologist passionate about bridging the gap between 
              complex business needs and cutting-edge <span className="text-cyan-600 dark:text-cyan-400 font-medium">Artificial Intelligence</span> solutions.
            </p>
            <p>
              My journey is defined by a relentless pursuit of efficiency. I don't just build websites; I construct 
              <span className="text-purple-600 dark:text-purple-400 font-medium"> scalable ecosystems</span> where automation handles the mundane, allowing human creativity to thrive. 
              With a disciplined foundation in daily journaling and continuous self-improvement, I bring clarity and structure to chaotic digital landscapes.
            </p>
            <p>
               Whether leading a team or coding a new module, my focus remains sharp: deliver value through innovation.
            </p>

            <div className="flex flex-wrap gap-3 pt-4">
              {['AI Integration', 'System Architecture', 'Team Leadership', 'Full Stack Dev'].map((tag) => (
                <span key={tag} className="px-4 py-2 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm font-mono text-cyan-700 dark:text-cyan-300 border border-slate-200 dark:border-slate-700 hover:border-cyan-500 transition-colors cursor-default shadow-sm">
                  # {tag}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Feature Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {cards.map((card, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 + idx * 0.1 }}
                className="p-6 bg-white dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800 transition-all shadow-md hover:shadow-lg dark:hover:shadow-[0_0_15px_rgba(34,211,238,0.1)] group"
              >
                <div className="mb-4 p-3 bg-slate-100 dark:bg-slate-900 rounded-lg inline-block group-hover:scale-110 transition-transform">
                  {card.icon}
                </div>
                <h4 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{card.title}</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm">{card.desc}</p>
              </motion.div>
            ))}
          </div>
          
        </div>
      </div>
    </section>
  );
};
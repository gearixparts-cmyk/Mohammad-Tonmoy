import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Linkedin, Mail, Instagram } from 'lucide-react';
import { TechScene } from './3d/TechScene';

export const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-50 dark:bg-slate-900 bg-gradient-to-b from-transparent via-transparent to-slate-100 dark:to-slate-900 pt-20 lg:pt-0">
      
      {/* 3D Background */}
      <TechScene />

      {/* Content Overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 lg:py-0">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-20">
          
          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex-1 text-center lg:text-left z-20 w-full"
          >
            <div className="inline-block px-3 py-1 mb-4 rounded-full bg-cyan-100 dark:bg-cyan-500/10 border border-cyan-200 dark:border-cyan-500/20 backdrop-blur-sm">
              <span className="text-cyan-700 dark:text-cyan-400 text-sm font-medium tracking-wide">FUTURE READY</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-slate-900 dark:text-white mb-6 leading-tight font-display">
              MD. Jahidul Alam <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 to-purple-600 dark:from-cyan-400 dark:to-purple-600">
                Tonmoy
              </span>
            </h1>
            
            <p className="text-lg sm:text-xl lg:text-2xl text-slate-600 dark:text-slate-300 mb-8 font-light max-w-2xl mx-auto lg:mx-0 leading-relaxed">
              AI & Automation Focused <br className="hidden sm:block" />
              <span className="text-cyan-600 dark:text-cyan-200 font-medium">Scalable Business Systems</span>
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 w-full">
              <a 
                href="#contact" 
                className="px-8 py-4 rounded-full bg-cyan-600 dark:bg-cyan-500 hover:bg-cyan-500 dark:hover:bg-cyan-400 text-white dark:text-slate-900 font-bold transition-all transform hover:scale-105 active:scale-95 shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 w-full sm:w-auto"
              >
                Contact Me <Mail className="w-5 h-5" />
              </a>
              <a 
                href="#projects" 
                className="px-8 py-4 rounded-full bg-white/80 dark:bg-slate-800/50 hover:bg-white dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-white font-medium transition-all hover:border-cyan-500 active:scale-95 flex items-center justify-center gap-2 backdrop-blur-sm w-full sm:w-auto shadow-sm"
              >
                View Projects <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="mt-12 flex items-center justify-center lg:justify-start gap-6 text-slate-500 dark:text-slate-400">
              <span className="text-sm uppercase tracking-widest border-b border-slate-300 dark:border-slate-700 pb-1">Connect</span>
              <a href="https://www.instagram.com/tonmoy_in/" target="_blank" rel="noopener noreferrer" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full active:scale-90"><Instagram className="w-6 h-6" /></a>
              <a href="mailto:muhammadtonmoy889@gmail.com" className="hover:text-cyan-600 dark:hover:text-cyan-400 transition-colors p-2 hover:bg-slate-200 dark:hover:bg-slate-800 rounded-full active:scale-90"><Mail className="w-6 h-6" /></a>
            </div>
          </motion.div>

          {/* Profile Image / Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="flex-1 flex justify-center lg:justify-end relative z-20"
          >
            <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96">
              {/* Rotating Rings Effect */}
              <div className="absolute inset-0 rounded-full border border-cyan-500/30 animate-[spin_10s_linear_infinite]"></div>
              <div className="absolute -inset-4 rounded-full border border-purple-500/20 animate-[spin_15s_linear_infinite_reverse]"></div>
              
              {/* Image Container */}
              <div className="absolute inset-2 rounded-full overflow-hidden border-4 border-white dark:border-slate-800/50 shadow-2xl bg-slate-200 dark:bg-slate-800 group">
                <img 
                  src="https://i.ibb.co/Nd0k88Vn/profile.jpg" 
                  onError={(e) => {
                    e.currentTarget.src = "https://ui-avatars.com/api/?name=Tonmoy&background=06b6d4&color=fff&size=512&font-size=0.4&bold=true";
                  }}
                  alt="MD. Jahidul Alam Tonmoy" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent pointer-events-none"></div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-slate-400 dark:text-slate-500 hidden sm:block"
      >
        <div className="w-6 h-10 border-2 border-slate-400 dark:border-slate-600 rounded-full flex justify-center p-2">
          <div className="w-1 h-3 bg-cyan-500 rounded-full" />
        </div>
      </motion.div>
    </section>
  );
};
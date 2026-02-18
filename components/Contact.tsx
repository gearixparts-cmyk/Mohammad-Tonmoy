import React from 'react';
import { Send, Mail, Instagram, MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-24 bg-gradient-to-t from-slate-100 to-slate-50 dark:from-slate-950 dark:to-slate-900 relative transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Contact Info Side */}
          <motion.div 
             initial={{ opacity: 0, x: -30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="space-y-8"
          >
            <div>
              <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-4">Let's Build the Future</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                Whether you have a groundbreaking idea, a business to scale, or just want to connect—I'm always open to new opportunities.
              </p>
            </div>

            <div className="space-y-6">
              <a href="mailto:muhammadtonmoy889@gmail.com" className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group shadow-sm active:scale-[0.98]">
                <div className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-cyan-100 dark:group-hover:bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 transition-colors">
                  <Mail className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-500 font-medium">Email</p>
                  <p className="text-slate-900 dark:text-white font-medium group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors break-all">muhammadtonmoy889@gmail.com</p>
                </div>
              </a>

              <a href="https://wa.me/8801967920101" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-green-500/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group shadow-sm active:scale-[0.98]">
                <div className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-green-100 dark:group-hover:bg-green-500/10 text-green-600 dark:text-green-400 transition-colors">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-500 font-medium">WhatsApp</p>
                  <p className="text-slate-900 dark:text-white font-medium group-hover:text-green-600 dark:group-hover:text-green-300 transition-colors">+880 1967 920 101</p>
                </div>
              </a>

              <a href="https://www.instagram.com/tonmoy_in/" target="_blank" rel="noopener noreferrer" className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-pink-500/50 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all group shadow-sm active:scale-[0.98]">
                <div className="p-3 rounded-full bg-slate-100 dark:bg-slate-800 group-hover:bg-pink-100 dark:group-hover:bg-pink-500/10 text-pink-600 dark:text-pink-400 transition-colors">
                  <Instagram className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-sm text-slate-500 dark:text-slate-500 font-medium">Instagram</p>
                  <p className="text-slate-900 dark:text-white font-medium group-hover:text-pink-600 dark:group-hover:text-pink-300 transition-colors">@tonmoy_in</p>
                </div>
              </a>
            </div>

            {/* Social Proof / Extra text */}
            <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
               <p className="text-slate-500 dark:text-slate-500 text-sm">
                 "Innovation distinguishes between a leader and a follower."
               </p>
            </div>
          </motion.div>

          {/* Contact Form Side */}
          <motion.div 
             initial={{ opacity: 0, x: 30 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
             className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-8 shadow-2xl relative overflow-hidden"
          >
             <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 blur-[80px] rounded-full pointer-events-none" />
             
             <form className="space-y-5 relative z-10" onSubmit={(e) => { e.preventDefault(); alert("Thank you for your message! I will get back to you soon."); }}>
                <div className="space-y-2">
                  <label htmlFor="name" className="text-sm font-medium text-slate-700 dark:text-slate-300">Name</label>
                  <input type="text" id="name" className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-700" placeholder="Your Name" required />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="email" className="text-sm font-medium text-slate-700 dark:text-slate-300">Email</label>
                  <input type="email" id="email" className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-700" placeholder="you@example.com" required />
                </div>
                
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-medium text-slate-700 dark:text-slate-300">Message</label>
                  <textarea id="message" rows={5} className="w-full bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 rounded-lg px-4 py-3 text-slate-900 dark:text-white focus:outline-none focus:border-cyan-500 transition-all placeholder:text-slate-400 dark:placeholder:text-slate-700" placeholder="How can we collaborate?" required></textarea>
                </div>

                <button type="submit" className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white font-bold rounded-lg transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg">
                  Send Message <Send className="w-4 h-4" />
                </button>
             </form>
          </motion.div>
        </div>
        
        <div className="text-center mt-24 pt-8 border-t border-slate-200 dark:border-slate-800/50 text-slate-500 dark:text-slate-600 text-sm">
          <p>© {new Date().getFullYear()} MD. Jahidul Alam Tonmoy. All rights reserved. <br/> <span className="text-slate-600 dark:text-slate-700 text-xs mt-1 block">Built with Vision & Intelligence</span></p>
        </div>
      </div>
    </section>
  );
};
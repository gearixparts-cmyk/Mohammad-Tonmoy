import React from 'react';
import { motion } from 'framer-motion';
import { Youtube, Instagram, Facebook, Globe, ShoppingBag, ExternalLink } from 'lucide-react';

const projects = [
  {
    title: "Subswala / JAT",
    category: "YouTube & Documentation",
    description: "My first business venture: A fully documented video channel focusing on tech tutorials, automation insights, and digital literacy. Building a community around system scaling.",
    role: "Content Strategist & Creator",
    tools: ["YouTube", "Video Editing", "Content Strategy", "Analytics"],
    links: [
      { icon: <Youtube className="w-4 h-4" />, url: "https://www.youtube.com/@weareJAT/videos", label: "Channel" }
    ],
    gradient: "from-red-900/40 to-slate-900"
  },
  {
    title: "GeariX Elite Parts",
    category: "E-commerce Ecosystem",
    description: "High-performance automotive parts brand. Established a strong multi-platform digital presence with social commerce integration and modern web storefronts.",
    role: "Founder & Lead Developer",
    tools: ["React", "Netlify", "Social Commerce", "Brand Identity"],
    links: [
      { icon: <Globe className="w-4 h-4" />, url: "https://gearixparts.netlify.app", label: "Store" },
      { icon: <Globe className="w-4 h-4" />, url: "https://bletoi.readdy.co/", label: "Landing" },
      { icon: <Instagram className="w-4 h-4" />, url: "https://www.instagram.com/gearixparts/", label: "IG" },
      { icon: <Facebook className="w-4 h-4" />, url: "https://www.facebook.com/profile.php?id=61583609421320", label: "FB" }
    ],
    gradient: "from-blue-900/40 to-slate-900"
  },
  {
    title: "Ashabori Jewelry",
    category: "Luxury Retail Platform",
    description: "A bespoke jewelry and accessories website for a client. Delivered a seamless, elegant shopping experience across multiple platform integrations (Wix, Lovable, Netlify).",
    role: "Developer & Consultant",
    tools: ["Wix", "Lovable", "Netlify", "UI/UX Design"],
    links: [
      { icon: <Globe className="w-4 h-4" />, url: "https://ashabori.netlify.app/", label: "Demo 1" },
      { icon: <ShoppingBag className="w-4 h-4" />, url: "https://ashabori.lovable.app/", label: "Demo 2" },
      { icon: <ExternalLink className="w-4 h-4" />, url: "https://my-site-kjut5a03-gearixparts.wix-vibe-site.com/", label: "Wix" }
    ],
    gradient: "from-yellow-900/40 to-slate-900"
  }
];

export const Projects: React.FC = () => {
  return (
    <section id="projects" className="py-24 bg-slate-100 dark:bg-slate-950 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="text-center mb-16"
        >
          <h2 className="text-sm font-bold tracking-widest text-cyan-600 dark:text-cyan-500 uppercase mb-2">Portfolio</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Selected Works</h3>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-500 to-purple-500 mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {projects.map((project, idx) => (
            <motion.div
               key={idx}
               initial={{ opacity: 0, y: 30 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: idx * 0.2 }}
               whileHover={{ y: -10 }}
               className="group relative bg-white dark:bg-slate-900 rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-cyan-500/50 transition-all duration-500 shadow-lg hover:shadow-[0_0_40px_rgba(34,211,238,0.1)] flex flex-col h-full"
            >
              {/* Card Header / Gradient Placeholder for Image */}
              <div className={`h-48 bg-gradient-to-br ${project.gradient} relative overflow-hidden`}>
                 {/* Texture Overlay */}
                 <div className="absolute inset-0 opacity-30" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.15) 1px, transparent 0)', backgroundSize: '20px 20px' }}></div>
                 
                 <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end">
                    <span className="inline-block px-3 py-1 bg-black/60 backdrop-blur-md rounded-lg text-xs font-mono text-cyan-300 border border-slate-700/50">
                      {project.category}
                    </span>
                 </div>
              </div>

              {/* Content */}
              <div className="p-6 flex-1 flex flex-col">
                <h4 className="text-2xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-cyan-600 dark:group-hover:text-cyan-400 transition-colors">
                  {project.title}
                </h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed mb-6 flex-1">
                  {project.description}
                </p>

                <div className="space-y-5">
                  <div>
                    <span className="text-xs text-slate-500 dark:text-slate-500 uppercase tracking-wider font-semibold">Tech Stack</span>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {project.tools.map((tool, tIdx) => (
                        <span key={tIdx} className="text-xs text-slate-700 dark:text-slate-300 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1 rounded">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3">
                    {project.links.map((link, lIdx) => (
                      <a 
                        key={lIdx}
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-3 py-1.5 bg-slate-100 dark:bg-slate-800 hover:bg-cyan-600 hover:text-white dark:hover:bg-cyan-600 dark:hover:text-white text-slate-700 dark:text-slate-300 rounded-md text-sm font-medium transition-all duration-300 group-hover:bg-slate-200 dark:group-hover:bg-slate-800"
                      >
                        {link.icon}
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
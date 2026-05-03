import React from 'react';
import { motion } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import { twMerge } from 'tailwind-merge';

const GalleryItem = ({ image, title, category, spanClasses, isVideo = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={twMerge("group relative overflow-hidden rounded-3xl cursor-pointer", spanClasses)}
    >
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
        style={{ backgroundImage: `url(${image})` }}
      />
      
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />

      {isVideo && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-16 h-16 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:bg-brand-accent/20 transition-all duration-300">
            <PlayCircle className="w-8 h-8 text-white ml-1" />
          </div>
        </div>
      )}

      {/* Content */}
      <div className="absolute inset-x-0 bottom-0 p-8 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <h4 className="text-2xl font-bold text-white mb-2">{title}</h4>
        <p className="text-cyan-300 font-medium tracking-wide uppercase text-sm">{category}</p>
      </div>

      {/* Hover border glow inset */}
      <div className="absolute inset-0 border-2 border-white/0 rounded-3xl group-hover:border-brand-accent/50 transition-colors duration-300" />
    </motion.div>
  );
};

const CinematicGallery = () => {
  const projects = [
    {
      title: "Neon Nexus Anthem",
      category: "Motion Graphics",
      image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop",
      spanClasses: "col-span-1 md:col-span-2 row-span-2 h-[500px]",
      isVideo: true
    },
    {
      title: "Aura Fintech App",
      category: "Product Design",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2670&auto=format&fit=crop",
      spanClasses: "col-span-1 h-[240px]",
    },
    {
      title: "Pulse Energy",
      category: "Brand Identity",
      image: "https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2670&auto=format&fit=crop",
      spanClasses: "col-span-1 h-[240px]",
    },
    {
      title: "Cyberpunk 2077 Visuals",
      category: "VFX & Compositing",
      image: "https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=2670&auto=format&fit=crop",
      spanClasses: "col-span-1 md:col-span-3 h-[400px]",
      isVideo: true
    }
  ];

  return (
    <section id="work" className="py-32 relative bg-[#0B1120]">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">Featured Work</h2>
            <p className="text-slate-400 text-lg max-w-xl">A curated selection of our most ambitious and impactful projects across digital, motion, and branding.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-auto">
          {projects.map((project, idx) => (
            <GalleryItem key={idx} {...project} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default CinematicGallery;

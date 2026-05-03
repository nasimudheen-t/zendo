import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlayCircle } from 'lucide-react';
import { useLocation } from 'react-router-dom';

const ALL_PROJECTS = [
  { id: 1, title: 'Neon Nexus Anthem', category: 'video', height: 'h-[400px]', img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop' },
  { id: 2, title: 'Aura Fintech App', category: 'web', height: 'h-[250px]', img: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop' },
  { id: 3, title: 'Pulse Energy', category: 'design', height: 'h-[350px]', img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=800&auto=format&fit=crop' },
  { id: 4, title: 'Cyberpunk 2077', category: 'video', height: 'h-[300px]', img: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?q=80&w=800&auto=format&fit=crop' },
  { id: 5, title: 'EcoStore Platform', category: 'web', height: 'h-[450px]', img: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop' },
  { id: 6, title: 'Vanguard Branding', category: 'design', height: 'h-[280px]', img: 'https://images.unsplash.com/photo-1626785724591-2dc1fc2a201d?q=80&w=800&auto=format&fit=crop' },
];

const WorkCategory = ({ category }) => {
  const location = useLocation();
  
  // if category prop isn't passed, infer from URL
  const currentCategory = category || location.pathname.split('/').pop();
  
  const filteredProjects = currentCategory === 'works' || !currentCategory 
    ? ALL_PROJECTS 
    : ALL_PROJECTS.filter(p => p.category === currentCategory);

  return (
    <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      <AnimatePresence mode="popLayout">
        {filteredProjects.map((project) => (
          <motion.div
            key={project.id}
            layout
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.4, type: 'spring' }}
            className={`group relative overflow-hidden rounded-3xl ${project.height} cursor-pointer`}
          >
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110"
              style={{ backgroundImage: `url(${project.img})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/90 via-[#0F172A]/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity duration-300" />
            
            {project.category === 'video' && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-14 h-14 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:scale-110 group-hover:bg-brand-accent/20 transition-all duration-300">
                  <PlayCircle className="w-6 h-6 text-white ml-1" />
                </div>
              </div>
            )}

            <div className="absolute inset-x-0 bottom-0 p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
              <h4 className="text-xl font-bold text-white mb-1">{project.title}</h4>
              <p className="text-cyan-300 font-medium tracking-wide uppercase text-xs">{project.category}</p>
            </div>
            <div className="absolute inset-0 border-2 border-white/0 rounded-3xl group-hover:border-brand-accent/50 transition-colors duration-300" />
          </motion.div>
        ))}
      </AnimatePresence>
    </motion.div>
  );
};

export default WorkCategory;

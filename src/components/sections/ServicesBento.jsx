import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Video, TrendingUp, Sparkles, MoveRight } from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const ServiceCard = ({ title, description, icon: Icon, className, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className={twMerge('group border-glow relative rounded-3xl p-[1px]', className)}
    >
      <div className="absolute inset-0 rounded-3xl bg-gradient-to-b from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      <div className="glass-panel h-full w-full rounded-[23px] p-8 md:p-10 flex flex-col relative z-10 bg-slate-900/60 transition-colors duration-500 hover:bg-slate-800/80">
        <div className="w-14 h-14 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center mb-8 text-brand-accent group-hover:scale-110 group-hover:rotate-3 transition-transform duration-500">
          <Icon className="w-7 h-7" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">{title}</h3>
        <p className="text-slate-400 leading-relaxed mb-8 flex-grow">{description}</p>
        <div className="flex items-center text-sm font-medium text-brand-accent gap-2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
          Discover More <MoveRight className="w-4 h-4" />
        </div>
      </div>
    </motion.div>
  );
};

const ServicesBento = () => {
  const services = [
    {
      title: "Digital Platforms & Web",
      description: "We build hyper-fast, scalable, and visually stunning web applications using modern stacks. From corporate portals to immersive e-commerce experiences.",
      icon: Code2,
      className: "md:col-span-2 lg:col-span-2 lg:row-span-2",
    },
    {
      title: "Motion & VFX",
      description: "Cinematic 3D animation, visual effects, and captivating motion graphics that tell a compelling story.",
      icon: Video,
      className: "md:col-span-1 lg:col-span-1 lg:row-span-1",
    },
    {
      title: "Growth Marketing",
      description: "Data-backed campaigns, SEO, and targeted media buying designed to scale traffic and maximize conversions.",
      icon: TrendingUp,
      className: "md:col-span-1 lg:col-span-1 lg:row-span-1",
    },
    {
      title: "Brand Strategy & Identity",
      description: "Crafting memorable brand identities, voice, and visual languages that resonate deeply with your audience.",
      icon: Sparkles,
      className: "md:col-span-2 lg:col-span-3",
    }
  ];

  return (
    <section id="services" className="py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
              Disciplines that <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-cyan-300">drive impact</span>
            </h2>
            <p className="text-slate-400 text-lg">We combine strategy, design, and technology to deliver transformative digital products.</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-fr">
          {services.map((service, idx) => (
            <ServiceCard 
              key={idx} 
              index={idx}
              title={service.title} 
              description={service.description} 
              icon={service.icon} 
              className={service.className} 
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesBento;

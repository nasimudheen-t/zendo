import { motion } from 'framer-motion';
import { ArrowRight, Code, Megaphone, Palette } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 }
};

export default function Home() {
  return (
    <div className="flex flex-col items-center">
      {/* Hero Section */}
      <section className="w-full min-h-[90vh] flex items-center relative px-4 sm:px-6 lg:px-8">
        {/* Abstract Background Elements */}
        <div className="absolute top-20 right-10 w-64 h-64 bg-[var(--accent-primary)] opacity-10 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-20 left-10 w-80 h-80 bg-[var(--accent-secondary)] opacity-10 blur-[120px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div 
            className="space-y-8 z-10"
            initial="initial"
            animate="animate"
            variants={{
              animate: { transition: { staggerChildren: 0.1 } }
            }}
          >
            <motion.div variants={fadeIn} className="inline-flex items-center gap-3 px-5 py-2 layered-card text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">
              <span className="w-2 h-2 rounded-full bg-[var(--accent-secondary)] animate-pulse" />
              Cyber-Noir Architecture
            </motion.div>
            
            <motion.h1 variants={fadeIn} className="text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1]">
              Depth In Every <br />
              <span className="text-gradient">Dimension.</span>
            </motion.h1>
            
            <motion.p variants={fadeIn} className="text-xl text-[var(--text-secondary)] max-w-lg leading-relaxed font-medium">
              Zendo Digital builds premium digital experiences utilizing a layered approach to design and state-of-the-art engineering.
            </motion.p>
            
            <motion.div variants={fadeIn} className="flex flex-wrap gap-6 pt-4">
              <Link to="/start-project" className="layered-btn bg-[var(--accent-primary)] text-white border-transparent hover:bg-violet-600 px-8 py-4 flex items-center gap-2">
                Start a Project <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/case-studies" className="layered-btn bg-[var(--bg-secondary)] text-[var(--text-primary)] px-8 py-4">
                Explore Work
              </Link>
            </motion.div>
          </motion.div>
          
          {/* Layered Cards Hero Graphic */}
          <div className="relative h-[600px] hidden lg:block z-10">
            <motion.div 
              initial={{ opacity: 0, x: 50, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="absolute top-10 right-0 w-80 h-96 layered-card p-8 flex flex-col justify-between z-20"
            >
              <div className="w-14 h-14 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-primary)] shadow-[4px_4px_0px_0px_var(--accent-secondary)] mb-6">
                <Code className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-3">Engineering</h3>
                <p className="text-[var(--text-secondary)] font-medium leading-relaxed">Robust architectures tailored for performance and scalability.</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -50, y: 50 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="absolute bottom-10 left-10 w-72 h-80 layered-card p-8 flex flex-col justify-between z-10 bg-[var(--bg-primary)] border-2 border-[var(--border-color)]"
            >
              <div className="w-14 h-14 rounded-xl bg-[var(--bg-secondary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--accent-secondary)] shadow-[4px_4px_0px_0px_var(--accent-primary)] mb-6">
                <Palette className="w-7 h-7" />
              </div>
              <div>
                <h3 className="text-xl font-bold mb-3">Creative</h3>
                <p className="text-[var(--text-secondary)] font-medium">Striking visuals with deep micro-interactions.</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="w-full py-32 border-t border-[var(--border-color)] bg-[var(--bg-secondary)] relative px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-20">
            <div className="max-w-2xl">
              <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Core <span className="text-gradient">Disciplines</span></h2>
              <p className="text-xl text-[var(--text-secondary)]">We focus on specialized areas to deliver unmatched quality and depth in every project we undertake.</p>
            </div>
            <Link to="/start-project" className="hidden md:flex layered-btn bg-[var(--bg-primary)] text-[var(--text-primary)]">
              View All Services
            </Link>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: 'Web Development', icon: Code, desc: 'Next.js, React, and high-performance serverless architectures.', link: '/web-development' },
              { title: 'Digital Marketing', icon: Megaphone, desc: 'Data-driven SEO, conversion rate optimization, and growth systems.', link: '/digital-marketing' },
              { title: 'Creative Studio', icon: Palette, desc: 'Poster design, cinematic video editing, and immersive branding.', link: '/creative-studio' }
            ].map((service, index) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Link to={service.link} className="block h-full layered-card p-10 group">
                  <div className="w-16 h-16 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-color)] flex items-center justify-center text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors shadow-[4px_4px_0px_0px_var(--accent-primary)] mb-8">
                    <service.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{service.title}</h3>
                  <p className="text-[var(--text-secondary)] font-medium mb-8 leading-relaxed">{service.desc}</p>
                  <span className="text-[var(--accent-primary)] font-bold flex items-center gap-2 group-hover:gap-4 transition-all">
                    Explore <ArrowRight className="w-5 h-5" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

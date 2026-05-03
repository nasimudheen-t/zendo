import { motion } from 'framer-motion';
import { Code2, Database, Cpu, LayoutTemplate, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const techStack = [
  { name: 'React', desc: 'Component Architecture' },
  { name: 'Next.js', desc: 'Server-Side Rendering' },
  { name: 'Node.js', desc: 'Backend Services' },
  { name: 'Tailwind', desc: 'Utility Styling' },
];

export default function WebDevelopment() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-32">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-flex items-center gap-3 px-4 py-1.5 layered-card text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-8">
            01 // Engineering
          </div>
          <h1 className="text-5xl md:text-6xl font-extrabold mb-8 leading-tight">
            Architecting <br/> <span className="text-gradient">The Future.</span>
          </h1>
          <p className="text-xl text-[var(--text-secondary)] leading-relaxed mb-10 font-medium">
            We build lightning-fast, scalable web applications. Our engineering team focuses on pristine code quality, robust state management, and pixel-perfect implementation.
          </p>
          <Link to="/start-project" className="layered-btn bg-[var(--text-primary)] text-[var(--bg-primary)] inline-flex items-center gap-2">
            Discuss Your Project <ArrowRight className="w-5 h-5" />
          </Link>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-2 gap-6"
        >
          {[
            { icon: LayoutTemplate, title: 'Frontend', desc: 'React & Vue' },
            { icon: Database, title: 'Backend', desc: 'Node & Postgres' },
            { icon: Code2, title: 'API Design', desc: 'GraphQL & REST' },
            { icon: Cpu, title: 'DevOps', desc: 'AWS & Vercel' },
          ].map((item, idx) => (
            <div key={item.title} className={`layered-card p-6 flex flex-col justify-center ${idx === 1 || idx === 3 ? 'translate-y-8' : ''}`}>
              <item.icon className="w-8 h-8 text-[var(--accent-secondary)] mb-4" />
              <h3 className="text-lg font-bold mb-1">{item.title}</h3>
              <p className="text-sm text-[var(--text-secondary)] font-medium">{item.desc}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <div className="py-20 border-t border-[var(--border-color)]">
        <h2 className="text-3xl font-bold mb-12 text-center">Tech <span className="text-gradient">Stack</span></h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {techStack.map((tech, i) => (
            <motion.div 
              key={tech.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="layered-card p-8 text-center"
            >
              <h4 className="text-xl font-bold mb-2">{tech.name}</h4>
              <p className="text-sm text-[var(--text-secondary)] font-medium">{tech.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const caseStudies = [
  {
    id: 'nexus',
    client: 'Nexus Financial',
    category: 'Web Dev & SEO',
    title: 'Scaling organic leads by 400% for a fintech disruptor.',
    metrics: [
      { label: 'Traffic Growth', value: '+400%' },
      { label: 'Conversion Rate', value: '4.2%' },
    ],
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
  },
  {
    id: 'aura',
    client: 'Aura Skincare',
    category: 'Creative & Dev',
    title: 'A cinematic e-commerce experience that redefined luxury online.',
    metrics: [
      { label: 'Sales Increase', value: '+150%' },
      { label: 'Bounce Rate', value: '-30%' },
    ],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop'
  },
  {
    id: 'vertigo',
    client: 'Vertigo Sports',
    category: 'Digital Marketing',
    title: 'Dominating the extreme sports market through aggressive PPC.',
    metrics: [
      { label: 'ROAS', value: '8.5x' },
      { label: 'Cost per Lead', value: '-45%' },
    ],
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=2070&auto=format&fit=crop'
  }
];

export default function CaseStudies() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl md:text-6xl font-extrabold mb-6"
        >
          Proven <span className="text-gradient">Results.</span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-xl text-[var(--text-secondary)] font-medium"
        >
          Deep dives into how we've engineered success for our partners.
        </motion.p>
      </div>

      <div className="space-y-16">
        {caseStudies.map((study, index) => (
          <motion.div
            key={study.id}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="layered-card overflow-hidden grid grid-cols-1 lg:grid-cols-2 group"
          >
            {/* Image Side */}
            <div className="relative h-64 lg:h-auto overflow-hidden border-b lg:border-b-0 lg:border-r border-[var(--border-color)]">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-105"
                style={{ backgroundImage: `url(${study.image})` }}
              />
              {/* Overlay for Cyber-Noir feel */}
              <div className="absolute inset-0 bg-[var(--bg-primary)]/20 group-hover:bg-transparent transition-colors duration-500" />
            </div>

            {/* Content Side */}
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-bold uppercase tracking-wider text-[var(--accent-primary)]">{study.category}</span>
                <span className="text-sm font-bold text-[var(--text-secondary)]">{study.client}</span>
              </div>
              
              <h2 className="text-3xl font-bold mb-6 group-hover:text-[var(--accent-secondary)] transition-colors">
                {study.title}
              </h2>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                {study.metrics.map(metric => (
                  <div key={metric.label} className="border-l-2 border-[var(--accent-primary)] pl-4">
                    <p className="text-2xl font-black text-[var(--text-primary)]">{metric.value}</p>
                    <p className="text-xs font-bold uppercase tracking-wide text-[var(--text-secondary)]">{metric.label}</p>
                  </div>
                ))}
              </div>

              <Link to="/contact" className="inline-flex items-center gap-2 font-bold hover:text-[var(--accent-primary)] transition-colors self-start mt-auto">
                Read Full Study <ArrowUpRight className="w-5 h-5" />
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

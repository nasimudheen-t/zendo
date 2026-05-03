import React, { useState } from 'react';
import PageTransition from '../components/layout/PageTransition';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, MapPin, Clock } from 'lucide-react';
import { Button } from '../components/ui/Button';

const JOBS = [
  { id: 1, title: 'Senior Frontend Engineer', type: 'Full-time', location: 'Remote', dept: 'Engineering', desc: 'Join our core engineering team to build high-performance React applications. Experience with Framer Motion and WebGL is a huge plus.' },
  { id: 2, title: 'Motion Designer', type: 'Contract', location: 'New York, US', dept: 'Design', desc: 'Looking for a cinematic motion designer capable of producing high-end VFX and 3D animations for top-tier clients.' },
  { id: 3, title: 'Growth Marketer', type: 'Full-time', location: 'London, UK', dept: 'Marketing', desc: 'Data-driven marketing expert to lead our acquisition campaigns and optimize our clients conversion funnels.' },
];

const Careers = () => {
  const [expandedId, setExpandedId] = useState(null);

  const toggleJob = (id) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <PageTransition>
      <section className="pt-32 pb-20 min-h-screen">
        <div className="max-w-4xl mx-auto px-6 md:px-12">
          <div className="text-center mb-16">
            <h1 className="text-5xl font-bold tracking-tight mb-6">Join the Nexus</h1>
            <p className="text-xl text-slate-400">
              We're always looking for brilliant minds to help us build the future of digital experiences.
            </p>
          </div>

          <div className="space-y-4">
            {JOBS.map((job) => (
              <div key={job.id} className="glass-panel border-glow rounded-2xl overflow-hidden transition-all duration-300">
                <button 
                  onClick={() => toggleJob(job.id)}
                  className="w-full text-left p-6 md:p-8 flex items-center justify-between focus:outline-none"
                >
                  <div>
                    <h3 className="text-2xl font-bold text-white mb-3">{job.title}</h3>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-400 font-medium">
                      <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {job.type}</span>
                      <span className="flex items-center gap-1"><MapPin className="w-4 h-4" /> {job.location}</span>
                      <span className="px-3 py-1 rounded-full bg-slate-800/80 border border-slate-700 text-brand-accent">{job.dept}</span>
                    </div>
                  </div>
                  <motion.div
                    animate={{ rotate: expandedId === job.id ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0 ml-4"
                  >
                    <ChevronDown className="text-white w-5 h-5" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {expandedId === job.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <div className="px-6 md:px-8 pb-8 pt-2 border-t border-white/5">
                        <p className="text-slate-300 mb-6 leading-relaxed bg-slate-900/50 p-4 rounded-xl">
                          {job.desc}
                        </p>
                        <Button variant="primary">Apply Now</Button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Careers;

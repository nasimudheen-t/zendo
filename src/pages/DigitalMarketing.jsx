import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { Target, TrendingUp, Search, BarChart } from 'lucide-react';

const processTimeline = [
  { step: '01', title: 'Audit & Analysis', desc: 'Deep dive into your current digital footprint and competitor landscape.' },
  { step: '02', title: 'Strategy Formulation', desc: 'Developing a customized, data-backed roadmap for growth.' },
  { step: '03', title: 'Execution', desc: 'Implementing SEO, paid campaigns, and content strategies.' },
  { step: '04', title: 'Optimization', desc: 'Continuous monitoring and A/B testing to maximize ROI.' },
];

function Counter({ from, to, duration, suffix = '' }) {
  const [count, setCount] = useState(from);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    
    let startTimestamp = null;
    const step = (timestamp) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * (to - from) + from));
      if (progress < 1) {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
  }, [isInView, from, to, duration]);

  return <span ref={ref}>{count}{suffix}</span>;
}

export default function DigitalMarketing() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      
      <div className="text-center max-w-3xl mx-auto mb-24">
        <div className="inline-flex items-center gap-3 px-4 py-1.5 layered-card text-xs font-bold uppercase tracking-wider text-[var(--accent-secondary)] mb-6">
          02 // Growth
        </div>
        <h1 className="text-5xl md:text-6xl font-extrabold mb-8 leading-tight">
          Data-Driven <br/> <span className="text-gradient">Domination.</span>
        </h1>
        <p className="text-xl text-[var(--text-secondary)] font-medium leading-relaxed">
          We turn data into revenue. Our marketing strategies are built on analytical rigor and creative execution to scale your brand aggressively.
        </p>
      </div>

      {/* Dynamic Growth Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-32">
        {[
          { label: 'Avg ROI Increase', value: 350, suffix: '%' },
          { label: 'Leads Generated', value: 50, suffix: 'k+' },
          { label: 'Organic Traffic', value: 200, suffix: '%' },
          { label: 'Ad Spend Managed', value: 10, suffix: 'M+' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="layered-card p-8 text-center bg-[var(--accent-primary)]/5 border-[var(--accent-primary)]/20"
          >
            <div className="text-4xl md:text-5xl font-black text-[var(--text-primary)] mb-2">
              <Counter from={0} to={stat.value} duration={2000} suffix={stat.suffix} />
            </div>
            <p className="text-sm text-[var(--accent-secondary)] font-bold uppercase tracking-wide">{stat.label}</p>
          </motion.div>
        ))}
      </div>

      {/* Multi-step Process Timeline */}
      <div className="mb-20">
        <h2 className="text-3xl font-bold mb-16 text-center">The Growth <span className="text-gradient">Process</span></h2>
        <div className="relative">
          {/* Connecting Line */}
          <div className="hidden md:block absolute top-1/2 left-0 w-full h-0.5 bg-[var(--border-color)] -translate-y-1/2 z-0" />
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {processTimeline.map((step, index) => (
              <motion.div 
                key={step.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="relative z-10 flex flex-col items-center text-center"
              >
                <div className="w-16 h-16 rounded-full layered-card flex items-center justify-center text-xl font-black text-[var(--accent-primary)] mb-6 bg-[var(--bg-primary)]">
                  {step.step}
                </div>
                <div className="layered-card p-6 w-full h-full">
                  <h3 className="text-lg font-bold mb-3">{step.title}</h3>
                  <p className="text-sm text-[var(--text-secondary)] font-medium leading-relaxed">{step.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}

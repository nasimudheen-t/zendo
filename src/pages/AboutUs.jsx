import React from 'react';
import PageTransition from '../components/layout/PageTransition';

const AboutUs = () => {
  return (
    <PageTransition>
      <section className="relative min-h-screen pt-32 pb-20">
        <div className="absolute inset-0 mesh-gradient opacity-30 mix-blend-screen pointer-events-none" />
        <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
          <div className="max-w-3xl mb-16">
            <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-6">
              Driven by <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-accent to-cyan-300">Curiosity.</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed">
              We are a collective of designers, engineers, and strategists. We believe in the power of digital experiences to shape the future of brands and connect with audiences on a deeper level.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mt-20">
            <div className="glass-panel p-10 rounded-3xl group border-glow">
              <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
              <p className="text-slate-400">
                To bridge the gap between complex technology and human-centric design. We build tools, platforms, and identities that empower businesses to scale seamlessly.
              </p>
            </div>
            <div className="glass-panel p-10 rounded-3xl group border-glow">
              <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
              <p className="text-slate-400">
                A world where digital interactions are as natural and engaging as physical ones. We strive to set new standards in aesthetics, performance, and accessibility.
              </p>
            </div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default AboutUs;

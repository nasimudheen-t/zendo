import React from 'react';
import { Outlet, NavLink } from 'react-router-dom';
import PageTransition from '../../components/layout/PageTransition';

const WorksLayout = () => {
  const categories = [
    { name: 'All Works', path: '/works', end: true },
    { name: 'Web Dev', path: '/works/web' },
    { name: 'Design', path: '/works/design' },
    { name: 'Video', path: '/works/video' },
  ];

  return (
    <PageTransition>
      <section className="pt-32 pb-20 min-h-screen">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="mb-12">
            <h1 className="text-5xl font-bold tracking-tight mb-8">Our Portfolio</h1>
            
            {/* Category Filter Nav */}
            <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar">
              {categories.map((cat) => (
                <NavLink
                  key={cat.name}
                  to={cat.path}
                  end={cat.end}
                  className={({ isActive }) => `
                    px-6 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-all duration-300
                    ${isActive 
                      ? 'bg-brand-accent text-[#0F172A] shadow-[0_0_15px_rgba(6,182,212,0.4)]' 
                      : 'bg-slate-800/50 text-slate-300 hover:bg-slate-800 hover:text-white border border-white/5'}
                  `}
                >
                  {cat.name}
                </NavLink>
              ))}
            </div>
          </div>

          <Outlet />
        </div>
      </section>
    </PageTransition>
  );
};

export default WorksLayout;

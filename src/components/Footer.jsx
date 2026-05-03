import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-[var(--bg-primary)] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <span className="text-2xl font-bold tracking-tighter flex items-center gap-2 mb-6">
              <span className="w-6 h-6 bg-[var(--accent-primary)] rounded-sm flex items-center justify-center">
                <span className="w-2 h-2 bg-[var(--bg-primary)] rounded-full"></span>
              </span>
              <span>Zendo</span>
              <span className="text-[var(--text-secondary)] font-medium">Digital</span>
            </span>
            <p className="text-[var(--text-secondary)] max-w-sm leading-relaxed">
              Pioneering digital experiences with layered depth. We combine technical excellence with striking visual aesthetics to elevate modern brands.
            </p>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6 text-[var(--text-primary)] border-b border-[var(--border-color)] pb-2 inline-block">Services</h3>
            <ul className="space-y-3 text-[var(--text-secondary)]">
              <li><Link to="/web-development" className="hover:text-[var(--accent-secondary)] transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-[var(--accent-primary)] rounded-full"></span> Web Development</Link></li>
              <li><Link to="/digital-marketing" className="hover:text-[var(--accent-secondary)] transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-[var(--accent-primary)] rounded-full"></span> Digital Marketing</Link></li>
              <li><Link to="/creative-studio" className="hover:text-[var(--accent-secondary)] transition-colors flex items-center gap-2"><span className="w-1 h-1 bg-[var(--accent-primary)] rounded-full"></span> Creative Studio</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-lg font-bold mb-6 text-[var(--text-primary)] border-b border-[var(--border-color)] pb-2 inline-block">Company</h3>
            <ul className="space-y-3 text-[var(--text-secondary)]">
              <li><Link to="/case-studies" className="hover:text-[var(--accent-secondary)] transition-colors">Case Studies</Link></li>
              <li><Link to="/start-project" className="hover:text-[var(--accent-secondary)] transition-colors">Start a Project</Link></li>
              <li><a href="#" className="hover:text-[var(--accent-secondary)] transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-[var(--border-color)] mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-[var(--text-secondary)] text-sm">
          <p>&copy; {new Date().getFullYear()} Zendo Digital. Layered Depth Design Language.</p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-[var(--text-primary)] transition-colors">Twitter</a>
            <a href="#" className="hover:text-[var(--text-primary)] transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-[var(--text-primary)] transition-colors">Instagram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

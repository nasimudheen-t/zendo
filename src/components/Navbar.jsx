import { NavLink, Link } from 'react-router-dom';
import { useTheme } from '../contexts/ThemeContext';
import { Moon, Sun, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Web Dev', path: '/web-development' },
  { name: 'Marketing', path: '/digital-marketing' },
  { name: 'Creative', path: '/creative-studio' },
  { name: 'Case Studies', path: '/case-studies' },
];

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed top-0 w-full z-50 layered-nav transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex-shrink-0">
            <NavLink to="/" className="text-2xl font-bold tracking-tighter flex items-center gap-2">
              <span className="w-6 h-6 bg-[var(--accent-primary)] rounded-sm flex items-center justify-center">
                <span className="w-2 h-2 bg-[var(--bg-primary)] rounded-full"></span>
              </span>
              <span>Zendo</span>
              <span className="text-[var(--text-secondary)] font-medium">Digital</span>
            </NavLink>
          </div>
          
          <div className="hidden lg:block">
            <div className="ml-10 flex items-center space-x-8">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  className={({ isActive }) =>
                    cn(
                      'px-3 py-2 text-sm font-medium transition-colors hover:text-[var(--accent-secondary)]',
                      isActive ? 'text-[var(--accent-primary)]' : 'text-[var(--text-secondary)]'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              
              <div className="flex items-center gap-4 pl-4 border-l border-[var(--border-color)]">
                <button
                  onClick={toggleTheme}
                  className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer text-[var(--text-primary)]"
                  aria-label="Toggle Theme"
                >
                  {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>
                <Link to="/start-project" className="layered-btn bg-[var(--bg-secondary)] text-[var(--text-primary)] text-sm px-4 py-2">
                  Start a Project
                </Link>
              </div>
            </div>
          </div>
          
          <div className="lg:hidden flex items-center gap-4">
            <button
              onClick={toggleTheme}
              className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] hover:border-[var(--accent-primary)] transition-colors cursor-pointer text-[var(--text-primary)]"
            >
              {theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-lg bg-[var(--bg-secondary)] border border-[var(--border-color)] text-[var(--text-primary)] focus:outline-none cursor-pointer"
            >
              {isOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[var(--bg-primary)] border-t border-[var(--border-color)] overflow-hidden shadow-xl"
          >
            <div className="px-4 pt-4 pb-6 space-y-2">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      'block px-4 py-3 rounded-lg text-base font-medium',
                      isActive ? 'bg-[var(--bg-secondary)] text-[var(--accent-primary)] border border-[var(--border-color)]' : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--bg-secondary)]'
                    )
                  }
                >
                  {link.name}
                </NavLink>
              ))}
              <div className="pt-4 mt-2 border-t border-[var(--border-color)]">
                <Link 
                  to="/start-project" 
                  onClick={() => setIsOpen(false)}
                  className="block w-full text-center layered-btn bg-[var(--bg-secondary)] text-[var(--text-primary)]"
                >
                  Start a Project
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

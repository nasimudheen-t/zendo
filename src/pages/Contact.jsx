import { motion } from 'framer-motion';
import { Mail, MapPin, ArrowRight } from 'lucide-react';

export default function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 min-h-[80vh] flex items-center">
      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="space-y-10"
        >
          <div>
            <div className="inline-flex items-center gap-3 px-4 py-1.5 layered-card text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-6">
              Initiate
            </div>
            <h1 className="text-5xl md:text-6xl font-extrabold mb-6 leading-tight">Start a <span className="text-gradient">Project.</span></h1>
            <p className="text-xl text-[var(--text-secondary)] font-medium leading-relaxed max-w-md">
              Ready to redefine your digital presence? Reach out and let's engineer something extraordinary together.
            </p>
          </div>

          <div className="space-y-8 pt-8 border-t border-[var(--border-color)]">
            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 rounded-xl layered-card flex items-center justify-center text-[var(--text-primary)] group-hover:text-[var(--accent-secondary)] transition-colors">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-[var(--text-secondary)] font-bold uppercase tracking-wider mb-1">Direct Line</p>
                <p className="font-bold text-xl">hello@zendodigital.com</p>
              </div>
            </div>

            <div className="flex items-start gap-6 group">
              <div className="w-14 h-14 rounded-xl layered-card flex items-center justify-center text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-[var(--text-secondary)] font-bold uppercase tracking-wider mb-1">Headquarters</p>
                <p className="font-bold text-xl">100 Cyber Avenue<br/>Sector 7, Neo-Tokyo</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Contact Form */}
        <motion.div 
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <form className="layered-card p-8 sm:p-10 space-y-6">
            <h3 className="text-2xl font-bold mb-6">Project Inquiry</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Full Name</label>
                <input 
                  type="text" 
                  id="name"
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg px-4 py-3 outline-none focus:border-[var(--accent-primary)] transition-colors font-medium"
                  placeholder="John Doe"
                />
              </div>
              <div className="space-y-2">
                <label htmlFor="company" className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Company</label>
                <input 
                  type="text" 
                  id="company"
                  className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg px-4 py-3 outline-none focus:border-[var(--accent-primary)] transition-colors font-medium"
                  placeholder="Acme Corp"
                />
              </div>
            </div>
            
            <div className="space-y-2">
              <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Email Address</label>
              <input 
                type="email" 
                id="email"
                className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg px-4 py-3 outline-none focus:border-[var(--accent-primary)] transition-colors font-medium"
                placeholder="john@example.com"
              />
            </div>
            
            <div className="space-y-2">
              <label htmlFor="service" className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Primary Interest</label>
              <select 
                id="service"
                className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg px-4 py-3 outline-none focus:border-[var(--accent-primary)] transition-colors appearance-none font-medium text-[var(--text-primary)]"
              >
                <option value="">Select a discipline</option>
                <option value="web">Web Development</option>
                <option value="marketing">Digital Marketing</option>
                <option value="creative">Creative Studio</option>
              </select>
            </div>

            <div className="space-y-2">
              <label htmlFor="message" className="text-xs font-bold uppercase tracking-wider text-[var(--text-secondary)]">Project Details</label>
              <textarea 
                id="message"
                rows={4}
                className="w-full bg-[var(--bg-primary)] border border-[var(--border-color)] rounded-lg px-4 py-3 outline-none focus:border-[var(--accent-primary)] transition-colors resize-none font-medium"
                placeholder="Describe your objectives..."
              />
            </div>

            <button 
              type="submit"
              className="w-full layered-btn bg-[var(--text-primary)] text-[var(--bg-primary)] border-transparent flex items-center justify-center gap-2 mt-4"
            >
              Submit Inquiry <ArrowRight className="w-5 h-5" />
            </button>
          </form>
        </motion.div>

      </div>
    </div>
  );
}

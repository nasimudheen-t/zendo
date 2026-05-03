import { motion } from 'framer-motion';

const posters = [
  { id: 1, img: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop', title: 'Neon Nights' },
  { id: 2, img: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?q=80&w=2070&auto=format&fit=crop', title: 'Abstract Void' },
  { id: 3, img: 'https://images.unsplash.com/photo-1604871000636-074fa5117945?q=80&w=2487&auto=format&fit=crop', title: 'Cyber Pulse' },
  { id: 4, img: 'https://images.unsplash.com/photo-1574169208507-84376144848b?q=80&w=2079&auto=format&fit=crop', title: 'Synthwave' },
  { id: 5, img: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?q=80&w=2070&auto=format&fit=crop', title: 'Dark Matter' },
  { id: 6, img: 'https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?q=80&w=2487&auto=format&fit=crop', title: 'Echo' },
];

export default function CreativeStudio() {
  return (
    <div className="w-full">
      {/* Video Hero Background */}
      <section className="relative w-full h-[70vh] flex items-center justify-center overflow-hidden border-b border-[var(--border-color)]">
        {/* Fallback dark overlay */}
        <div className="absolute inset-0 bg-[var(--bg-primary)]/80 z-10" />
        
        {/* Placeholder stock video */}
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-0 opacity-40 mix-blend-luminosity"
        >
          <source src="https://cdn.pixabay.com/vimeo/328320493/ink-23010.mp4?width=1280&hash=850c9044cc2862a9b2c3abf9958eecc4d2ccba25" type="video/mp4" />
        </video>

        <div className="relative z-20 text-center px-4">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-3 px-4 py-1.5 border border-[var(--border-color)] bg-[var(--bg-primary)]/50 backdrop-blur-sm rounded-full text-xs font-bold uppercase tracking-wider text-[var(--accent-primary)] mb-6">
              03 // Studio
            </div>
            <h1 className="text-6xl md:text-8xl font-black mb-6 tracking-tighter text-white drop-shadow-2xl">
              VISUAL <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-emerald-400">IMPACT.</span>
            </h1>
            <p className="text-xl text-gray-300 font-medium max-w-xl mx-auto">
              Cinematic video editing and avant-garde poster design that captures attention and refuses to let go.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Dark-mode optimized Gallery */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="flex justify-between items-end mb-12">
          <h2 className="text-3xl font-bold">Poster <span className="text-gradient">Archive</span></h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posters.map((poster, index) => (
            <motion.div
              key={poster.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              className="layered-card overflow-hidden group cursor-pointer aspect-[4/5] relative"
            >
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110 grayscale group-hover:grayscale-0"
                style={{ backgroundImage: `url(${poster.img})` }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-primary)] via-transparent to-transparent opacity-90" />
              
              <div className="absolute bottom-0 left-0 w-full p-6 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                <div className="w-8 h-1 bg-[var(--accent-primary)] mb-3 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
                <h3 className="text-xl font-bold text-white">{poster.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}

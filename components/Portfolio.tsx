import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Project } from '../types';
import { ArrowUpRight } from 'lucide-react';

const projects: Project[] = [
  { id: 1, title: "Neon Fashion", category: "WooCommerce", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=800&auto=format&fit=crop" },
  { id: 2, title: "FinTech Corp", category: "Company Websites", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" },
  { id: 3, title: "Aero Dynamics", category: "Webflow", image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?q=80&w=800&auto=format&fit=crop" },
  { id: 4, title: "Luxe Estate", category: "Graphic Design", image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?q=80&w=800&auto=format&fit=crop" },
  { id: 5, title: "Green Earth", category: "Shopify", image: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=800&auto=format&fit=crop" },
  { id: 6, title: "Urban Arch", category: "Company Websites", image: "https://images.unsplash.com/photo-1487958449943-2429e8be8625?q=80&w=800&auto=format&fit=crop" },
];

const categories = ["All", "WooCommerce", "Company Websites", "Shopify", "Webflow", "Graphic Design"];

const Portfolio: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  
  // Logic for custom cursor inside grid
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  const [isHoveringGrid, setIsHoveringGrid] = useState(false);
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (gridRef.current) {
        const rect = gridRef.current.getBoundingClientRect();
        setCursorPos({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top
        });
      }
    };
    const el = gridRef.current;
    if (el) {
        el.addEventListener('mousemove', handleMouseMove);
        el.addEventListener('mouseenter', () => setIsHoveringGrid(true));
        el.addEventListener('mouseleave', () => setIsHoveringGrid(false));
    }
    return () => {
        if (el) {
            el.removeEventListener('mousemove', handleMouseMove);
            el.removeEventListener('mouseenter', () => setIsHoveringGrid(true));
            el.removeEventListener('mouseleave', () => setIsHoveringGrid(false));
        }
    };
  }, []);

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section id="portfolio" className="py-32 bg-black relative border-t border-zinc-900 overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="flex flex-col xl:flex-row justify-between items-end mb-20 gap-8">
            <div className="max-w-3xl">
                <h2 className="text-orange-500 font-bold tracking-widest text-sm uppercase mb-4">Selected Works</h2>
                <h3 className="text-5xl md:text-7xl font-bold text-white mb-6">Our Showcase</h3>
            </div>
            
            <div className="flex flex-wrap gap-3 justify-start xl:justify-end">
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setActiveCategory(cat)}
                        className={`px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 border ${
                            activeCategory === cat 
                            ? 'bg-white text-black border-white' 
                            : 'bg-transparent text-zinc-500 border-zinc-800 hover:border-zinc-600 hover:text-white'
                        }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>
        </div>

        <div className="relative" ref={gridRef}>
            {/* Custom Floating Cursor for Portfolio Area */}
            <motion.div 
                className="absolute w-24 h-24 bg-orange-500 rounded-full pointer-events-none z-50 flex items-center justify-center mix-blend-difference"
                animate={{
                    x: cursorPos.x - 48,
                    y: cursorPos.y - 48,
                    opacity: isHoveringGrid ? 1 : 0,
                    scale: isHoveringGrid ? 1 : 0
                }}
                transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
            >
                <span className="text-white font-bold text-sm tracking-widest">VIEW</span>
            </motion.div>

            <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                <AnimatePresence mode='popLayout'>
                    {filteredProjects.map((project) => (
                        <motion.div
                            layout
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4 }}
                            className="group relative h-[500px] w-full bg-zinc-900/50 rounded-none overflow-hidden cursor-none border-b border-zinc-800"
                        >
                            {/* Image */}
                            <div className="absolute inset-0 overflow-hidden">
                                <img 
                                    src={project.image} 
                                    alt={project.title} 
                                    className="object-cover w-full h-full transition-transform duration-1000 group-hover:scale-110 opacity-60 group-hover:opacity-100 grayscale group-hover:grayscale-0"
                                />
                            </div>

                            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80"></div>

                            {/* Content */}
                            <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                                    <div className="flex justify-between items-center mb-2">
                                        <span className="text-orange-500 text-xs font-bold uppercase tracking-widest">
                                            {project.category}
                                        </span>
                                    </div>
                                    <h4 className="text-white text-3xl font-bold leading-tight">
                                        {project.title}
                                    </h4>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;
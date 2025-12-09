import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Code, ShoppingCart, Layout, Smartphone, PenTool, BarChart3, ArrowRight } from 'lucide-react';
import { Service } from '../types';

const services: Service[] = [
  {
    title: "Web Development",
    description: "Responsive, fast, and clean websites that deliver a great user experience.",
    icon: Code,
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "WordPress Dev",
    description: "Easy-to-manage websites built for flexibility and long-term growth.",
    icon: Layout,
    image: "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "WooCommerce",
    description: "Powerful stores with smooth checkout and optimized performance.",
    icon: ShoppingCart,
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Webflow Dev",
    description: "Modern animations and visually appealing interactive layouts.",
    icon: Smartphone,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Shopify Store",
    description: "Stores built for sales, simplicity, and brand growth.",
    icon: BarChart3,
    image: "https://images.unsplash.com/photo-1472851294608-415522f96319?q=80&w=1600&auto=format&fit=crop"
  },
  {
    title: "Graphic Design",
    description: "Brand identities, logos, and visuals that help you stand out.",
    icon: PenTool,
    image: "https://images.unsplash.com/photo-1626785774573-4b799314346d?q=80&w=1600&auto=format&fit=crop"
  }
];

const Services: React.FC = () => {
  const targetRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-72%"]);
  
  return (
    <section ref={targetRef} id="services" className="relative h-[400vh] bg-black">
      
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden perspective-container bg-black">
        
        {/* Simple Noise Background */}
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0 bg-black">
             <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay"></div>
        </div>

        {/* Section Title */}
        <div className="absolute top-10 left-6 md:left-20 z-20 pointer-events-none">
             <motion.h2 
              initial={{ opacity: 0, y: -20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-orange-500 font-bold tracking-widest text-sm uppercase mb-3"
            >
              Expertise
            </motion.h2>
            <motion.h3 
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-5xl md:text-7xl font-bold text-white tracking-tighter"
            >
              OUR SERVICES
            </motion.h3>
        </div>

        {/* 3D Curve Container */}
        <div className="w-full h-[75vh] relative z-10 flex items-center" 
             style={{ perspective: '2000px' }}> 
            
            <div className="absolute inset-0 pointer-events-none z-20 bg-gradient-to-r from-black via-transparent to-black w-full h-full" />
            
            <motion.div 
                style={{ x }} 
                className="flex gap-0 pl-[5vw] items-center h-full will-change-transform"
            >
            {services.map((service, index) => (
                <div 
                    key={index} 
                    className="relative w-[90vw] md:w-[65vw] h-full flex-shrink-0 group border-r border-white/5"
                >
                    <div className="w-full h-full relative overflow-hidden bg-zinc-900">
                        <img 
                            src={service.image} 
                            alt={service.title} 
                            className="w-full h-full object-cover transition-all duration-700 grayscale group-hover:grayscale-0"
                        />
                        
                        {/* Darker Gradient for Readability */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent opacity-90 transition-colors duration-500"></div>

                        {/* Large, Editorial Typography */}
                        <div className="absolute bottom-0 left-0 w-full p-12 md:p-16 z-20">
                             <div className="flex items-center gap-6 mb-6">
                                 <span className="text-7xl font-bold text-white/20 group-hover:text-orange-500/20 transition-colors">
                                     0{index + 1}
                                 </span>
                                 <div className="bg-white text-black w-14 h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                                    <service.icon className="w-6 h-6" />
                                </div>
                             </div>

                            <h4 className="text-4xl md:text-6xl font-bold text-white mb-6 group-hover:text-orange-500 transition-colors tracking-tighter">
                                {service.title}
                            </h4>
                            <div className="h-[1px] w-full bg-white/20 mb-6 group-hover:bg-orange-500/50 transition-colors"></div>
                            
                            <div className="flex justify-between items-end">
                                <p className="text-gray-200 text-xl leading-relaxed max-w-lg font-light">
                                    {service.description}
                                </p>
                                <div className="hidden md:flex items-center gap-2 text-white font-bold uppercase tracking-wider text-sm opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
                                    <span>Details</span>
                                    <ArrowRight className="w-5 h-5 text-orange-500" />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
            </motion.div>
        </div>

      </div>
    </section>
  );
};

export default Services;
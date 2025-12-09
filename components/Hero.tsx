import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

const Hero: React.FC = () => {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollY } = useScroll();

  // Parallax effects suitable for relative positioning
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.3,
      },
    },
  };

  const childVariants = {
    hidden: { y: 100, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", damping: 12, stiffness: 100 },
    },
  };

  const titleText1 = "DIGITAL";
  const titleText2 = "GIANTS";

  return (
    <section ref={containerRef} className="relative h-screen flex items-center justify-center overflow-hidden bg-black z-10">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none opacity-50"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          style={{ y, opacity }}
          className="origin-center will-change-transform flex flex-col items-center"
        >
          <motion.h2 
            initial={{ opacity: 0, letterSpacing: "0.5em" }}
            animate={{ opacity: 1, letterSpacing: "0.2em" }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="text-orange-500 font-bold text-sm md:text-base uppercase mb-8"
          >
            Welcome to Codzila
          </motion.h2>
          
          <div className="mb-8 relative">
             {/* Staggered Text Animation */}
            <motion.div 
              className="flex flex-col items-center justify-center leading-[0.9]"
              variants={containerVariants}
              initial="hidden"
              animate="visible"
            >
              <div className="flex overflow-hidden">
                {titleText1.split("").map((char, index) => (
                  <motion.span 
                    key={index} 
                    variants={childVariants}
                    className="text-6xl md:text-8xl lg:text-[10rem] font-bold text-white tracking-tighter"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
              <div className="flex overflow-hidden">
                {titleText2.split("").map((char, index) => (
                  <motion.span 
                    key={index} 
                    variants={childVariants}
                    className="text-6xl md:text-8xl lg:text-[10rem] font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500 tracking-tighter"
                  >
                    {char}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </div>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="text-gray-300 text-lg md:text-2xl max-w-3xl mx-auto mb-12 leading-relaxed font-light"
          >
             We create WordPress, WooCommerce, Webflow, Shopify, and custom-built websites that not only look great but also help your business grow.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.4 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <a
              href="#contact"
              className="px-12 py-5 bg-white text-black font-bold rounded-full hover:bg-orange-500 hover:text-white transition-all duration-300 transform hover:scale-105 flex items-center gap-2 group text-base md:text-lg tracking-wide shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_20px_rgba(249,115,22,0.4)]"
            >
              Start Your Project
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#portfolio"
              className="px-12 py-5 bg-transparent border border-zinc-700 text-white font-bold rounded-full hover:bg-zinc-900 hover:border-white transition-all text-base md:text-lg tracking-wide"
            >
              View Portfolio
            </a>
          </motion.div>
        </motion.div>
      </div>
      
      {/* Scroll Hint */}
      <motion.div 
        style={{ opacity: useTransform(scrollY, [0, 200], [1, 0]) }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-zinc-500 text-xs font-bold tracking-[0.2em] uppercase">Scroll</span>
        <motion.div 
            animate={{ height: [30, 60, 30] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-[1px] bg-gradient-to-b from-orange-500 to-transparent"
        />
      </motion.div>
    </section>
  );
};

export default Hero;
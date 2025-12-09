import React from 'react';
import { motion } from 'framer-motion';
import { Users, Target, Zap, Globe, CheckCircle2 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-zinc-950 relative overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-5 pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        
        {/* Section 1: About Us */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-32">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-6">About Us</h4>
            <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
              Welcome to <span className="text-orange-500">Codzila</span>
            </h2>
            <p className="text-white mb-8 text-2xl font-light leading-relaxed">
              A creative web development and design agency that builds modern, clean, and high-performing websites.
            </p>
            <p className="text-gray-400 mb-8 text-lg leading-relaxed">
              We create WordPress, WooCommerce, Webflow, Shopify, and custom-built websites that not only look great but also help your business grow. Whether you need an online store, a company website, or a fully custom digital experience, we make the entire process simple, smooth, and stress-free.
            </p>
            <div className="flex items-center space-x-4 text-white font-medium border-l-4 border-orange-500 pl-6">
                <span className="text-lg">Your ideas matter — and we turn them into digital experiences that work.</span>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ duration: 0.8 }}
             className="bg-zinc-900 border border-zinc-800 p-10 md:p-12 rounded-3xl relative overflow-hidden group hover:border-orange-500/50 transition-colors shadow-2xl"
          >
             <div className="absolute top-0 right-0 w-40 h-40 bg-orange-500/10 rounded-full blur-3xl -mr-20 -mt-20"></div>
             <h3 className="text-3xl font-bold text-white mb-8">Why We Excel</h3>
             <ul className="space-y-6">
                {['Quality work', 'Clear communication', 'On-time delivery', 'Stress-free process'].map((item, i) => (
                    <li key={i} className="flex items-center space-x-4 text-gray-200 text-lg">
                        <div className="min-w-[24px]">
                           <CheckCircle2 className="text-orange-500 w-6 h-6" />
                        </div>
                        <span>{item}</span>
                    </li>
                ))}
             </ul>
          </motion.div>
        </div>

        {/* Section 2: Who We Are */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-2 lg:order-1 relative"
            >
                <div className="relative bg-zinc-900 border border-zinc-800 p-10 md:p-12 rounded-3xl hover:border-zinc-700 transition-colors shadow-2xl">
                    <h3 className="text-3xl font-bold text-white mb-8">Our Team</h3>
                    <p className="text-gray-300 mb-8 text-lg leading-relaxed">
                        The team at Codzila brings together skilled developers, creative designers, and digital experts who are passionate about building meaningful online experiences.
                    </p>
                    <div className="grid grid-cols-2 gap-6">
                        <div className="bg-black p-6 rounded-2xl border border-zinc-800">
                            <h4 className="text-orange-500 font-bold text-3xl mb-1">24/7</h4>
                            <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Support</p>
                        </div>
                        <div className="bg-black p-6 rounded-2xl border border-zinc-800">
                            <h4 className="text-orange-500 font-bold text-3xl mb-1">100%</h4>
                            <p className="text-sm text-gray-400 uppercase tracking-wider font-semibold">Commitment</p>
                        </div>
                    </div>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="order-1 lg:order-2"
            >
                 <h4 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-6">Who We Are</h4>
                 <h2 className="text-4xl md:text-6xl font-bold text-white mb-8 leading-tight">
                    Professional. <br /> Creative. <br /><span className="text-zinc-600">Reliable.</span>
                 </h2>
                 <p className="text-white mb-6 text-xl leading-relaxed">
                    Codzila is a team of professional designers, developers, and creative thinkers based in Karachi, Pakistan.
                 </p>
                 <p className="text-gray-400 text-lg leading-relaxed">
                    We specialize in <span className="text-white font-bold">WooCommerce</span>, helping brands create powerful and easy-to-manage online stores. We use simple communication, modern technology, and collaborative teamwork to bring your ideas to life.
                 </p>
            </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
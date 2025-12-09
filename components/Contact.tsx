import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Mail, MessageSquare, ArrowRight } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-32 bg-black relative">
       <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-zinc-800 to-transparent"></div>
       
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
            
            <div>
                <h2 className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-4">Get in Touch</h2>
                <h3 className="text-5xl md:text-7xl font-black text-white mb-8 leading-tight">
                    Let's Start <br /> A Project
                </h3>
                <p className="text-gray-400 text-lg mb-12">
                    Have an idea? Planning to launch a website? Or want to upgrade your existing site? We're here to help anytime.
                </p>

                <div className="space-y-8">
                    <div className="flex items-start space-x-6 group">
                        <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800 group-hover:border-orange-500 transition-colors">
                             <MapPin className="text-white group-hover:text-orange-500 transition-colors" size={20} />
                        </div>
                        <div>
                            <h5 className="text-white font-bold text-xl mb-1">Visit Us</h5>
                            <p className="text-gray-400">Karachi, Pakistan</p>
                        </div>
                    </div>
                    
                    <div className="flex items-start space-x-6 group">
                        <div className="w-12 h-12 rounded-full bg-zinc-900 flex items-center justify-center border border-zinc-800 group-hover:border-orange-500 transition-colors">
                             <MessageSquare className="text-white group-hover:text-orange-500 transition-colors" size={20} />
                        </div>
                        <div>
                            <h5 className="text-white font-bold text-xl mb-1">Chat With Us</h5>
                            <p className="text-gray-400">Fast response & clear communication.</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="bg-zinc-900/30 p-8 md:p-10 rounded-3xl border border-zinc-800/50 backdrop-blur-sm">
                <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Your Name</label>
                            <input type="text" className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder:text-zinc-700" placeholder="John Doe" />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Email Address</label>
                            <input type="email" className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder:text-zinc-700" placeholder="john@example.com" />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Project Type</label>
                        <select className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-orange-500 transition-all">
                            <option>Web Development</option>
                            <option>WooCommerce Store</option>
                            <option>Shopify Store</option>
                            <option>Graphic Design</option>
                            <option>Other</option>
                        </select>
                    </div>
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Message</label>
                        <textarea rows={4} className="w-full bg-black border border-zinc-800 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all placeholder:text-zinc-700" placeholder="Tell us about your project..."></textarea>
                    </div>
                    <motion.button 
                        whileHover={{ scale: 1.01 }}
                        whileTap={{ scale: 0.99 }}
                        className="w-full bg-orange-500 text-white font-bold py-5 rounded-xl hover:bg-orange-600 transition-all flex items-center justify-center gap-2 group"
                    >
                        Send Message
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </motion.button>
                </form>
            </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
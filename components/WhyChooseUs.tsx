import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, Clock, DollarSign, Briefcase, Star, Zap, Shield, Users } from 'lucide-react';

const WhyChooseUs: React.FC = () => {
  return (
    <section className="py-32 bg-zinc-950 border-t border-zinc-900 relative">
      <div className="container mx-auto px-6 relative z-10">
        
        <div className="mb-24 max-w-4xl">
            <h2 className="text-orange-500 font-bold tracking-widest text-sm uppercase mb-4">Why Us</h2>
            <h3 className="text-5xl md:text-7xl font-bold text-white mb-6">
                Not Just Another <br/> <span className="text-zinc-700">Digital Agency.</span>
            </h3>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-32">
            {/* Main Feature - Large Card */}
            <div className="col-span-1 md:col-span-2 lg:col-span-2 row-span-2 bg-zinc-900 p-10 md:p-12 rounded-[2rem] border border-zinc-800 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-80 h-80 bg-orange-500/10 rounded-full blur-[100px] -mr-40 -mt-40 transition-opacity group-hover:opacity-100 opacity-40"></div>
                <div className="relative z-10 h-full flex flex-col justify-between">
                    <div>
                        <div className="w-14 h-14 bg-orange-500 rounded-2xl flex items-center justify-center mb-8 text-black shadow-lg shadow-orange-500/20">
                            <Star fill="black" size={28} />
                        </div>
                        <h4 className="text-3xl md:text-4xl font-bold text-white mb-6">A Partner You Can Trust</h4>
                        <p className="text-gray-300 text-xl leading-relaxed">
                             We don't just build websites; we build relationships. We work with businesses, startups, and brands to help them achieve real results through strategic design and robust development.
                        </p>
                    </div>
                    <div className="mt-10 pt-10 border-t border-white/10 flex items-center gap-6">
                         <div className="flex -space-x-4">
                            {[1,2,3].map(i => (
                                <div key={i} className="w-12 h-12 rounded-full bg-zinc-800 border-2 border-zinc-900 flex items-center justify-center text-xs text-white font-bold">
                                    <Users size={18} />
                                </div>
                            ))}
                         </div>
                         <div className="text-base text-gray-400">
                             <span className="text-white font-bold text-xl">500+</span> <br/>Happy Clients
                         </div>
                    </div>
                </div>
            </div>

            {/* Feature 2 */}
            <div className="col-span-1 md:col-span-1 bg-black p-8 md:p-10 rounded-[2rem] border border-zinc-800 hover:border-zinc-600 transition-colors flex flex-col justify-center">
                <Zap className="text-orange-500 mb-6" size={40} />
                <h4 className="text-2xl font-bold text-white mb-3">Fast Delivery</h4>
                <p className="text-gray-400 text-base leading-relaxed">We value your time. Streamlined workflows ensure we meet deadlines every time.</p>
            </div>

            {/* Feature 3 */}
            <div className="col-span-1 md:col-span-1 bg-black p-8 md:p-10 rounded-[2rem] border border-zinc-800 hover:border-zinc-600 transition-colors flex flex-col justify-center">
                <Shield className="text-orange-500 mb-6" size={40} />
                <h4 className="text-2xl font-bold text-white mb-3">Secure Code</h4>
                <p className="text-gray-400 text-base leading-relaxed">Built with security best practices to keep your data and business safe.</p>
            </div>

            {/* Feature 4 - Tall */}
            <div className="col-span-1 md:col-span-1 row-span-2 bg-zinc-900 p-8 md:p-10 rounded-[2rem] border border-zinc-800 flex flex-col justify-center text-center hover:border-orange-500/30 transition-colors">
                 <div className="mb-8 mx-auto w-20 h-20 rounded-full bg-black flex items-center justify-center border border-zinc-800 shadow-xl">
                    <Clock className="text-white" size={32} />
                 </div>
                 <h4 className="text-5xl font-bold text-white mb-2">24/7</h4>
                 <p className="text-orange-500 font-bold uppercase tracking-widest text-sm mb-8">Support</p>
                 <p className="text-gray-300 text-lg leading-relaxed">Our global team ensures someone is always available to help you.</p>
            </div>

            {/* Feature 5 */}
            <div className="col-span-1 md:col-span-2 bg-black p-8 md:p-10 rounded-[2rem] border border-zinc-800 flex flex-col md:flex-row items-center justify-between group hover:bg-zinc-900 transition-colors gap-6">
                <div>
                    <h4 className="text-2xl font-bold text-white mb-2">WooCommerce Experts</h4>
                    <p className="text-gray-400 text-base">Specialized in high-conversion stores.</p>
                </div>
                <div className="w-14 h-14 rounded-full bg-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg">
                    <CheckCircle className="text-black" size={28} />
                </div>
            </div>
        </div>

        {/* Pricing Models */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
                { title: "Fixed Price", icon: DollarSign, desc: "Perfect for well-defined projects with clear scope." },
                { title: "Monthly Retainer", icon: Clock, desc: "Dedicated resources for ongoing growth." },
                { title: "Hourly Model", icon: Briefcase, desc: "Flexible support whenever you need it." }
            ].map((model, idx) => (
                <motion.div 
                    key={idx}
                    whileHover={{ y: -5 }}
                    className="bg-zinc-900 border border-zinc-800 p-8 md:p-10 rounded-3xl hover:border-orange-500 transition-all duration-300 group"
                >
                    <div className="flex items-center gap-5 mb-6">
                        <div className="bg-orange-500/10 w-14 h-14 rounded-2xl flex items-center justify-center group-hover:bg-orange-500 transition-colors">
                            <model.icon className="text-orange-500 group-hover:text-white transition-colors w-7 h-7" />
                        </div>
                        <h4 className="text-2xl font-bold text-white">{model.title}</h4>
                    </div>
                    <p className="text-gray-400 text-lg leading-relaxed">{model.desc}</p>
                </motion.div>
            ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;
import React from 'react';
import { motion } from 'framer-motion';
import { MessageSquare, LayoutTemplate, Code2, SearchCheck, Rocket, Headset } from 'lucide-react';

const steps = [
  { id: 1, title: "Discuss", description: "Understand goals.", icon: MessageSquare },
  { id: 2, title: "Plan", description: "Create roadmap.", icon: LayoutTemplate },
  { id: 3, title: "Design", description: "Visual layouts.", icon: Code2 },
  { id: 4, title: "Develop", description: "Code & build.", icon: Code2 },
  { id: 5, title: "Test", description: "Quality assurance.", icon: SearchCheck },
  { id: 6, title: "Launch", description: "Go live.", icon: Rocket },
];

const Process: React.FC = () => {
  return (
    <section id="process" className="py-32 bg-zinc-950 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <h2 className="text-orange-500 font-bold tracking-widest text-sm uppercase mb-3">Methodology</h2>
          <h3 className="text-4xl md:text-6xl font-black text-white mb-6">How We Work</h3>
        </div>

        {/* Desktop Connected Steps */}
        <div className="hidden lg:flex justify-between items-center relative">
          {/* Connecting Line (SVG) */}
          <div className="absolute top-1/2 left-0 w-full -translate-y-1/2 h-24 z-0">
             <svg className="w-full h-full" preserveAspectRatio="none">
                <motion.path
                   d="M0,50 Q100,50 150,50 T300,50 T450,50 T600,50 T750,50 T900,50 T1200,50"
                   fill="none"
                   stroke="#27272a"
                   strokeWidth="2"
                />
                 <motion.path
                   d="M0,50 Q100,50 150,50 T300,50 T450,50 T600,50 T750,50 T900,50 T1200,50"
                   fill="none"
                   stroke="#f97316"
                   strokeWidth="2"
                   initial={{ pathLength: 0 }}
                   whileInView={{ pathLength: 1 }}
                   transition={{ duration: 2, ease: "easeInOut" }}
                />
             </svg>
          </div>

          {steps.map((step, index) => (
            <motion.div
              key={step.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className="relative z-10 flex flex-col items-center"
            >
              <div className="w-20 h-20 rounded-full bg-black border-2 border-zinc-800 flex items-center justify-center group hover:border-orange-500 hover:shadow-[0_0_30px_rgba(249,115,22,0.3)] transition-all duration-300">
                <step.icon className="text-gray-400 group-hover:text-white transition-colors w-8 h-8" />
              </div>
              <div className="mt-6 text-center">
                <div className="text-orange-500 text-xs font-bold mb-1">STEP 0{step.id}</div>
                <h4 className="text-white font-bold text-xl mb-1">{step.title}</h4>
                <p className="text-zinc-500 text-xs max-w-[120px] mx-auto">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Mobile Vertical Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:hidden">
            {steps.map((step) => (
                <div key={step.id} className="bg-zinc-900/50 border border-zinc-800 p-6 rounded-xl flex items-center space-x-4">
                    <div className="bg-black p-3 rounded-lg text-orange-500">
                        <step.icon size={24} />
                    </div>
                    <div>
                        <h4 className="text-white font-bold">{step.title}</h4>
                        <p className="text-gray-500 text-sm">{step.description}</p>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
};

export default Process;
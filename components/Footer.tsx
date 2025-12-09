import React from 'react';
import { Rocket, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-zinc-950 border-t border-zinc-900 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center">
            
            <div className="mb-6 md:mb-0 text-center md:text-left">
                <a href="#" className="flex items-center justify-center md:justify-start space-x-2 mb-4">
                    <div className="bg-zinc-800 p-1.5 rounded-lg">
                        <Rocket className="text-orange-500 w-5 h-5" />
                    </div>
                    <span className="text-xl font-bold text-white tracking-tighter">
                        COD<span className="text-orange-500">ZILA</span>
                    </span>
                </a>
                <p className="text-gray-500 text-sm max-w-xs">
                    Building digital experiences that leave a lasting impression.
                </p>
            </div>

            <div className="flex space-x-6">
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Linkedin size={20} /></a>
                <a href="#" className="text-gray-400 hover:text-orange-500 transition-colors"><Twitter size={20} /></a>
            </div>
        </div>
        
        <div className="border-t border-zinc-900 mt-8 pt-8 text-center text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Codzila. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
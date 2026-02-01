
import React from 'react';
import { ProfileData } from '../types';

interface HeroProps {
  data: ProfileData;
}

const Hero: React.FC<HeroProps> = ({ data }) => {
  return (
    <div className="flex flex-col items-center text-center space-y-10 md:space-y-12 py-10">
      <div className="relative group">
        <div className="w-36 h-36 md:w-48 md:h-48 rounded-full bg-chic-blush dark:bg-midnight-800 p-1.5 shadow-2xl transition-all duration-700 hover:rotate-6">
          <div className="w-full h-full rounded-full overflow-hidden border-2 border-pearl-50 dark:border-midnight-900">
            <img 
              src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${data.name}&backgroundColor=E5D4D9`} 
              alt={data.name} 
              className="w-full h-full object-cover scale-110"
            />
          </div>
        </div>
        <div className="absolute -bottom-1 -right-1 bg-chic-rose dark:bg-chic-mauve px-4 py-1.5 rounded-sm shadow-xl border border-pearl-50/20">
          <span className="text-[9px] font-black text-white uppercase tracking-[0.25em]">IT Student</span>
        </div>
      </div>
      
      <div className="space-y-6 max-w-3xl">
        <h1 className="serif text-5xl md:text-8xl text-midnight-900 dark:text-chic-blush font-bold tracking-tight">
          {data.name}
        </h1>
        <p className="text-midnight-800/60 dark:text-chic-blush/50 text-base md:text-lg font-medium leading-loose px-8 md:px-20">
          Crafting sophisticated digital architecture and seamless logic. Currently honing expertise in Information Technology at Quezon City University.
        </p>
      </div>

      <div className="flex gap-6">
        <a 
          href={`mailto:${data.email}`}
          className="bg-midnight-900 dark:bg-chic-blush text-white dark:text-midnight-950 px-10 py-4 rounded-none border border-midnight-900 dark:border-chic-blush text-xs font-black uppercase tracking-[0.3em] hover:bg-transparent hover:text-midnight-900 dark:hover:bg-transparent dark:hover:text-chic-blush transition-all duration-300"
        >
          Inquire
        </a>
      </div>
    </div>
  );
};

export default Hero;

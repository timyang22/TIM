
import React from 'react';
import { Skill } from '../types';

interface SkillCardProps {
  skill: Skill;
}

const SkillCard: React.FC<SkillCardProps> = ({ skill }) => {
  const getColors = () => {
    switch(skill.category) {
      case 'Technical': return 'border-chic-mauve/30 dark:border-chic-mauve/50 text-chic-mauve bg-chic-mauve/5';
      case 'Tools': return 'border-midnight-900/10 dark:border-chic-blush/10 text-midnight-900/60 dark:text-chic-blush/60';
      case 'Soft': return 'border-chic-rose/30 dark:border-chic-rose/50 text-chic-rose bg-chic-rose/5';
      default: return 'border-stone-200 text-stone-500';
    }
  };

  return (
    <div className={`px-4 py-2 rounded-none border text-[9px] font-black uppercase tracking-[0.2em] transition-all duration-300 hover:bg-white dark:hover:bg-midnight-800 cursor-default shadow-sm hover:shadow-md ${getColors()}`}>
      {skill.name}
    </div>
  );
};

export default SkillCard;

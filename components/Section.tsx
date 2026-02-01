
import React from 'react';

interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const Section: React.FC<SectionProps> = ({ title, children }) => {
  return (
    <section className="space-y-10">
      <div className="space-y-2">
        <h2 className="serif text-3xl font-bold text-midnight-900 dark:text-chic-blush">{title}</h2>
        <div className="h-0.5 w-12 bg-chic-rose dark:bg-chic-mauve opacity-50" />
      </div>
      <div>
        {children}
      </div>
    </section>
  );
};

export default Section;

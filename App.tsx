
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Section from './components/Section';
import SkillCard from './components/SkillCard';
import GithubReadmeExporter from './components/GithubReadmeExporter';
import ResumePolisher from './components/ResumePolisher';
import { TIMMY_DATA } from './constants';

const App: React.FC = () => {
  const [view, setView] = useState<'portfolio' | 'generator'>('portfolio');
  const [isDarkMode, setIsDarkMode] = useState(false);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      document.body.classList.remove('light');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
      document.body.classList.add('light');
    }
  }, [isDarkMode]);

  const toggleTheme = () => setIsDarkMode(!isDarkMode);

  return (
    <div className={`min-h-screen pb-20 selection:bg-chic-rose/30 transition-colors duration-500`}>
      <Header 
        currentView={view} 
        onViewChange={setView} 
        isDarkMode={isDarkMode} 
        onToggleTheme={toggleTheme} 
      />
      
      <main className="max-w-5xl mx-auto px-6 pt-32">
        {view === 'portfolio' ? (
          <div className="space-y-24 animate-fadeIn">
            <Hero data={TIMMY_DATA} />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
              <div className="lg:col-span-8 space-y-20">
                <Section title="Career Trajectory">
                  <div className="space-y-12">
                    {TIMMY_DATA.experiences.map((exp, i) => (
                      <div key={i} className="group relative pl-8 border-l border-chic-blush dark:border-midnight-800">
                        <div className="absolute -left-1.5 top-1.5 w-3 h-3 bg-chic-rose dark:bg-chic-mauve rounded-full border-2 border-pearl-50 dark:border-midnight-950 group-hover:scale-125 transition-transform duration-300" />
                        <h3 className="serif font-bold text-xl text-midnight-900 dark:text-chic-blush">{exp.role}</h3>
                        <p className="text-chic-rose dark:text-chic-mauve font-semibold text-sm tracking-wide mb-4">{exp.company} • {exp.period}</p>
                        <ul className="space-y-2 text-midnight-800/80 dark:text-chic-blush/60 text-sm leading-relaxed max-w-2xl">
                          {exp.description.map((item, j) => <li key={j} className="flex gap-2"><span>•</span> {item}</li>)}
                        </ul>
                      </div>
                    ))}
                  </div>
                </Section>

                <Section title="Educational Background">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                    {TIMMY_DATA.education.map((edu, i) => (
                      <div key={i} className="p-8 bg-white dark:bg-midnight-900 rounded-lg shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-none border border-pearl-100 dark:border-midnight-800 hover:-translate-y-1 transition-all duration-300">
                        <span className="text-[10px] uppercase tracking-[0.2em] text-chic-rose dark:text-chic-mauve font-black mb-4 block">{edu.status}</span>
                        <h3 className="serif font-bold text-lg text-midnight-900 dark:text-chic-blush leading-snug mb-2">{edu.degree}</h3>
                        <p className="text-midnight-800/60 dark:text-chic-blush/40 text-sm">{edu.school}</p>
                        <p className="text-chic-rose/50 dark:text-chic-mauve/50 text-[11px] font-bold mt-6 tracking-widest">{edu.period}</p>
                      </div>
                    ))}
                  </div>
                </Section>
              </div>

              <div className="lg:col-span-4 space-y-16">
                <Section title="Competencies">
                  <div className="flex flex-wrap gap-2.5">
                    {TIMMY_DATA.skills.map((skill, i) => (
                      <SkillCard key={i} skill={skill} />
                    ))}
                  </div>
                </Section>

                <Section title="Channel">
                  <div className="bg-chic-blush/20 dark:bg-midnight-900 p-8 rounded-xl space-y-6 border border-chic-blush/30 dark:border-midnight-800 shadow-inner">
                    <div className="flex items-center gap-4 text-midnight-800/70 dark:text-chic-blush/60 text-xs font-medium tracking-wider">
                      <div className="w-10 h-10 rounded-full bg-white dark:bg-midnight-800 flex items-center justify-center text-chic-rose dark:text-chic-mauve shadow-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
                      </div>
                      <a href={`mailto:${TIMMY_DATA.email}`} className="hover:text-chic-rose dark:hover:text-chic-mauve transition-colors uppercase">{TIMMY_DATA.email}</a>
                    </div>
                    <div className="flex items-center gap-4 text-midnight-800/70 dark:text-chic-blush/60 text-xs font-medium tracking-wider">
                      <div className="w-10 h-10 rounded-full bg-white dark:bg-midnight-800 flex items-center justify-center text-chic-rose dark:text-chic-mauve shadow-sm">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z"/></svg>
                      </div>
                      <span className="uppercase">{TIMMY_DATA.phone}</span>
                    </div>
                  </div>
                </Section>
                
                <ResumePolisher data={TIMMY_DATA} />
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fadeIn">
            <GithubReadmeExporter data={TIMMY_DATA} />
          </div>
        )}
      </main>

      <footer className="mt-32 border-t border-chic-blush/10 dark:border-midnight-800 py-16 text-center">
        <div className="serif italic text-midnight-900/30 dark:text-chic-blush/20 text-sm mb-4">Timmy E. Tolledo</div>
        <p className="text-[10px] uppercase tracking-[0.4em] text-midnight-900/40 dark:text-chic-blush/30">Sophisticated Identity Hub &copy; {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
};

export default App;

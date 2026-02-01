
import React from 'react';

interface HeaderProps {
  currentView: 'portfolio' | 'generator';
  onViewChange: (view: 'portfolio' | 'generator') => void;
  isDarkMode: boolean;
  onToggleTheme: () => void;
}

const Header: React.FC<HeaderProps> = ({ currentView, onViewChange, isDarkMode, onToggleTheme }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-pearl-50/90 dark:bg-midnight-950/90 backdrop-blur-xl border-b border-chic-blush/10 dark:border-midnight-800/50 transition-all duration-500">
      <div className="max-w-6xl mx-auto px-8 h-20 flex items-center justify-between">
        <div className="serif text-2xl font-black text-midnight-900 dark:text-chic-blush tracking-tighter">T.T.</div>
        
        <div className="flex items-center gap-8">
          <nav className="hidden md:flex items-center gap-10">
            <button
              onClick={() => onViewChange('portfolio')}
              className={`text-[10px] uppercase font-black tracking-[0.3em] transition-all duration-300 ${
                currentView === 'portfolio' 
                  ? 'text-chic-rose dark:text-chic-mauve border-b border-chic-rose dark:border-chic-mauve pb-1' 
                  : 'text-midnight-900/40 dark:text-chic-blush/40 hover:text-midnight-900 dark:hover:text-chic-blush'
              }`}
            >
              Portfolio
            </button>
            <button
              onClick={() => onViewChange('generator')}
              className={`text-[10px] uppercase font-black tracking-[0.3em] transition-all duration-300 ${
                currentView === 'generator' 
                  ? 'text-chic-rose dark:text-chic-mauve border-b border-chic-rose dark:border-chic-mauve pb-1' 
                  : 'text-midnight-900/40 dark:text-chic-blush/40 hover:text-midnight-900 dark:hover:text-chic-blush'
              }`}
            >
              Readme
            </button>
          </nav>

          <button 
            onClick={onToggleTheme}
            className="group relative w-12 h-6 rounded-full bg-chic-blush/20 dark:bg-midnight-800 transition-colors duration-500 flex items-center px-1"
            title="Switch Ambiance"
          >
            <div className={`w-4 h-4 rounded-full bg-chic-rose dark:bg-chic-mauve transition-all duration-500 transform ${isDarkMode ? 'translate-x-6' : 'translate-x-0'}`} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;

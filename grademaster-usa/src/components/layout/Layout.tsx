import React from 'react';
import { Link } from 'react-router-dom';
import { GraduationCap, Menu, X, Sun, Moon } from 'lucide-react';
import { useDarkMode } from '../../hooks/useDarkMode';

export const Header = () => {
  const [isOpen, setIsOpen] = React.useState(false);
  const { isDark, toggleTheme } = useDarkMode();

  return (
    <header className="bg-navy dark:bg-navy-dark text-white sticky top-0 z-50 shadow-md transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-2">
            <GraduationCap className="h-8 w-8 text-gold" />
            <span className="text-xl font-bold tracking-tight">GradeMaster <span className="text-gold">USA</span></span>
          </Link>
          
          <nav className="hidden md:flex items-center space-x-8 text-sm font-medium">
            <Link to="/tools/weighted-gpa-calculator" className="hover:text-gold transition-colors">GPA Calculator</Link>
            <Link to="/tools/final-exam-calculator" className="hover:text-gold transition-colors">Final Exam</Link>
            <Link to="/tools/study-schedule-generator" className="hover:text-gold transition-colors">Study Plan</Link>
            <Link to="/tools/essay-title-generator" className="hover:text-gold transition-colors">Essay Titles</Link>
            <Link to="/how-to-calculate-gpa" className="hover:text-gold transition-colors">Resources</Link>
            
            <button 
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun size={20} className="text-gold" /> : <Moon size={20} />}
            </button>
          </nav>

          <div className="flex items-center md:hidden">
            <button 
              onClick={toggleTheme}
              className="p-2 mr-2 rounded-full hover:bg-white/10 transition-colors"
              aria-label="Toggle Theme"
            >
              {isDark ? <Sun size={20} className="text-gold" /> : <Moon size={20} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="p-2">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-navy-light dark:bg-navy-dark border-t border-white/10 px-4 py-4 space-y-2">
          <Link to="/tools/weighted-gpa-calculator" className="block py-2 hover:text-gold">GPA Calculator</Link>
          <Link to="/tools/final-exam-calculator" className="block py-2 hover:text-gold">Final Exam</Link>
          <Link to="/tools/study-schedule-generator" className="block py-2 hover:text-gold">Study Plan</Link>
          <Link to="/tools/essay-title-generator" className="block py-2 hover:text-gold">Essay Titles</Link>
          <Link to="/tools/word-to-pages-converter" className="block py-2 hover:text-gold">Word to Pages</Link>
          <Link to="/how-to-calculate-gpa" className="block py-2 hover:text-gold">Resources</Link>
        </div>
      )}
    </header>
  );
};

export const Footer = () => (
  <footer className="bg-slate-900 text-slate-400 py-12 px-4 border-t border-slate-800">
    <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center space-x-2 text-white mb-4">
          <GraduationCap className="h-6 w-6 text-gold" />
          <span className="text-lg font-bold">GradeMaster USA</span>
        </div>
        <p className="max-w-xs text-sm">
          Empowering US students with precision academic tools. Built for high school and college success.
        </p>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Tools</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/tools/weighted-gpa-calculator" className="hover:text-gold">Weighted GPA</Link></li>
          <li><Link to="/tools/final-exam-calculator" className="hover:text-gold">Final Exam Score</Link></li>
          <li><Link to="/tools/study-schedule-generator" className="hover:text-gold">Study Plan Generator</Link></li>
          <li><Link to="/tools/essay-title-generator" className="hover:text-gold">Essay Title Generator</Link></li>
          <li><Link to="/tools/word-to-pages-converter" className="hover:text-gold">Word to Pages</Link></li>
        </ul>
      </div>
      <div>
        <h4 className="text-white font-semibold mb-4 text-sm uppercase tracking-wider">Resources</h4>
        <ul className="space-y-2 text-sm">
          <li><Link to="/how-to-calculate-gpa" className="hover:text-gold">How to Calculate GPA</Link></li>
          <li><Link to="/what-is-weighted-gpa" className="hover:text-gold">What is Weighted GPA?</Link></li>
          <li><Link to="/us-gpa-scale-explained" className="hover:text-gold">US GPA Scale Guide</Link></li>
        </ul>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-slate-800 text-xs text-center">
      © {new Date().getFullYear()} GradeMaster USA. All rights reserved.
    </div>
  </footer>
);

export const AdPlaceholder = ({ type }: { type: 'banner' | 'sidebar' | 'content' }) => {
  const styles = {
    banner: 'w-full h-24 mb-8',
    sidebar: 'w-full h-64 mb-6',
    content: 'w-full h-48 my-8'
  };
  
  return (
    <div className={`ad-placeholder ${styles[type]}`}>
      Advertisement Placeholder
    </div>
  );
};

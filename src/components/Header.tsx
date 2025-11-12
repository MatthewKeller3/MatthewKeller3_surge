import { useState, useEffect } from 'react';
import { Blocks } from 'lucide-react';
import resumePdf from '../assets/resume.pdf?inline';

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-violet-500/20 shadow-lg shadow-violet-500/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-4 py-3 sm:px-6 sm:py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 cursor-pointer group" onClick={() => scrollToSection('hero')}>
            <Blocks className="w-8 h-8 text-cyan-400 group-hover:text-violet-400 transition-colors animate-pulse-glow" />
            <span className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-violet-400 group-hover:bg-clip-text transition-all">BlockDev</span>
          </div>

          <div className="hidden md:flex items-center gap-8">
            {['About', 'Skills', 'Projects', 'Pricing', 'Contact'].map((item) => (
              <button
                key={item}
                onClick={() => scrollToSection(item.toLowerCase())}
                className="text-gray-300 hover:text-cyan-400 transition-colors duration-200 font-medium relative group"
              >
                {item}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-cyan-400 to-violet-400 group-hover:w-full transition-all duration-300"></span>
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-4 flex-col sm:flex-row">
            <a
              href={resumePdf}
              download="Matthew-Keller-Resume.pdf"
              className="px-4 sm:px-6 py-1.5 sm:py-2 bg-slate-800/50 text-white rounded-lg font-medium text-sm sm:text-base hover:bg-violet-500/20 border border-violet-500/30 transition-all duration-300 text-center"
            >
              Download Resume
            </a>
            <button
              onClick={() => scrollToSection('contact')}
              className="px-4 sm:px-6 py-1.5 sm:py-2 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg hover:shadow-xl hover:shadow-violet-500/50 transition-all duration-300 font-medium text-sm sm:text-base"
            >
              Get in Touch
            </button>
          </div>
        </div>
      </nav>
    </header>
  );
}

import { Github, Linkedin, Mail, ArrowDown } from 'lucide-react';
import resumePdf from '../assets/resume.pdf?inline';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="min-h-screen flex flex-col items-center justify-center px-4 pt-20 pb-16 sm:px-6 sm:pt-24 md:pt-32 sm:pb-24"
    >
      {/* Profile Image - Centered at the top */}
      <div className="relative group mb-12">
        <div className="relative w-32 h-32 sm:w-40 sm:h-40 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-violet-500/30 shadow-2xl shadow-violet-500/20 transition-all duration-500 transform group-hover:scale-105">
          <img
            src="/images/Keller.jpg"
            alt="Keller"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="absolute -inset-4 rounded-full border-2 border-violet-400/50 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10"></div>
        <div className="absolute -inset-6 rounded-full border border-violet-300/30 opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-20"></div>
      </div>

      {/* Main Content */}
      <div className="container mx-auto max-w-4xl text-center">
        <div className="inline-block mb-6 px-4 py-2 bg-violet-500/10 border border-violet-500/30 rounded-full animate-pulse-glow">
          <span className="text-violet-300 font-medium">Full-Stack Developer</span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight sm:leading-[1.15] animate-slide-left">
          Bridging
          <span className="bg-gradient-to-r from-cyan-400 via-violet-400 to-cyan-400 bg-clip-text text-transparent animate-gradient">
            {' '}
            Business{' '}
          </span>
          with Blockchain
        </h1>

        <p className="text-base sm:text-lg text-gray-400 mb-8 leading-relaxed">
          I build blockchain solutions that connect traditional businesses with Web3 technologies. Working with clients across industries. From accounting firms to engineering companies, I develop smart contracts in Solidity, create decentralized applications, and implement secure DeFi infrastructure. I'm particularly focused on Layer 2 solutions, which offer the scalability and cost-efficiency that make blockchain practical for real-world use. Whether you need NFT platforms, automated yield systems, cross-chain integrations, or simply want to explore how blockchain can improve your operations. I work closely with my clients to build solutions that are secure, efficient, and individualized to their specific project. My approach is straightforward: understand your needs, leverage the right technology, and deliver results.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12 animate-slide-right w-full sm:w-auto">
          <button
            onClick={() => scrollToSection('projects')}
            className="w-full sm:w-auto px-8 py-3 sm:py-4 bg-gradient-to-r from-cyan-500 to-violet-500 text-white rounded-lg font-medium hover:shadow-xl hover:shadow-violet-500/50 transition-all duration-300 transform hover:scale-105"
          >
            View Projects
          </button>
          <button
            onClick={() => scrollToSection('contact')}
            className="w-full sm:w-auto px-8 py-3 sm:py-4 bg-slate-800/50 text-white rounded-lg font-medium hover:bg-violet-500/20 border border-violet-500/30 transition-all duration-300"
          >
            Contact Me
          </button>
          <a
            href={resumePdf}
            download="Matthew-Keller-Resume.pdf"
            className="w-full sm:w-auto px-8 py-3 sm:py-4 bg-slate-800/50 text-white rounded-lg font-medium hover:bg-violet-500/20 border border-violet-500/30 transition-all duration-300 inline-block text-center"
          >
            Download Resume
          </a>
        </div>

        <div className="flex items-center justify-center gap-6 mb-12 sm:mb-20">
          <a
            href="https://github.com/MatthewKeller3"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-violet-400 transition-colors"
          >
            <Github size={24} />
          </a>
          <a
            href="https://www.linkedin.com/in/matthew-keller-0b1155215/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-violet-400 transition-colors"
          >
            <Linkedin size={24} />
          </a>
          <button
            onClick={() => scrollToSection('contact')}
            className="text-gray-400 hover:text-violet-400 transition-colors cursor-pointer"
          >
            <Mail size={24} />
          </button>
        </div>

        <div className="text-center animate-bounce">
          <button
            onClick={() => scrollToSection('about')}
            className="text-gray-400 hover:text-violet-400 transition-colors"
          >
            <span className="block mb-2 text-sm">Scroll Down</span>
            <ArrowDown size={24} className="mx-auto" />
          </button>
        </div>
      </div>
    </section>
  );
}

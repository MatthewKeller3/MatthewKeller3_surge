import { Github, Linkedin, Mail, Blocks } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 px-6 border-t border-violet-500/20">
      <div className="container mx-auto max-w-6xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <Blocks className="w-6 h-6 text-violet-400" />
            <span className="text-lg font-bold text-white">BlockDev</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://github.com/MatthewKeller3"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-violet-400 transition-colors"
            >
              <Github className="w-5 h-5" />
            </a>
            <a
              href="https://www.linkedin.com/in/matthew-keller-0b1155215/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-violet-400 transition-colors"
            >
              <Linkedin className="w-5 h-5" />
            </a>
            <a
              href="mailto:MatthewJKeller3@gmail.com"
              className="text-gray-400 hover:text-violet-400 transition-colors"
            >
              <Mail className="w-5 h-5" />
            </a>
          </div>

          <div className="text-gray-400 text-sm">
            © {currentYear} Matthew Keller. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}

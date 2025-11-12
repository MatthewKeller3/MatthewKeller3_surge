import { ExternalLink, Github } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Trifecta Bot v3',
      description: 'Professional-grade multi-strategy MEV trading system for advanced DeFi opportunities with intelligent automation and real-time monitoring.',
      tech: ['JavaScript', 'Solidity', 'TypeScript'],
      github: 'https://github.com/MatthewKeller3/trifecta_bot_v3_use',
      demo: '',
      gradient: 'from-cyan-400 via-pink-500 to-purple-500',
      image: '/images/trifecta-bot.svg',
    },
    {
      title: '007 Sniper',
      description: 'Multi-strategy DeFi system featuring token launch sniping, flash loan leveraged yield farming, and airdrop farming automation with real-time monitoring.',
      tech: ['JavaScript'],
      github: 'https://github.com/MatthewKeller3/007_sniper_use',
      demo: '',
      gradient: 'from-green-400 via-emerald-500 to-red-500',
      image: '/images/007-sniper.svg',
    },
    {
      title: 'AlgoGator',
      description: 'DEX aggregator with multi-pool price comparison and automatic best route finding. Features real-time updates with modern React UI.',
      tech: ['JavaScript', 'Solidity', 'HTML', 'CSS'],
      github: 'https://github.com/MatthewKeller3/AlgoGator',
      demo: '',
      gradient: 'from-purple-500 via-violet-500 to-pink-500',
      image: '/images/algogator.svg',
    },
  ];

  return (
    <section id="projects" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Featured Projects
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl border border-violet-500/30 overflow-hidden hover:border-violet-400/60 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/10 group"
            >
              <div className={`h-2 bg-gradient-to-r ${project.gradient}`}></div>
              
              {project.image && (
                <div className="relative h-40 sm:h-48 overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-contain bg-slate-900/80 group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              )}

              <div className="p-5 sm:p-6 text-center">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-violet-400 transition-colors">
                  {project.title}
                </h3>
                <p className="text-sm sm:text-base text-gray-400 mb-4 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-5 justify-center">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-slate-700/50 text-gray-300 rounded text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4 justify-center">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-gray-400 hover:text-violet-400 transition-colors"
                  >
                    <Github className="w-5 h-5" />
                    <span className="text-sm font-medium">Code</span>
                  </a>
                  {project.demo ? (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-gray-400 hover:text-violet-400 transition-colors"
                    >
                      <ExternalLink className="w-5 h-5" />
                      <span className="text-sm font-medium">Demo</span>
                    </a>
                  ) : (
                    <span className="flex items-center gap-2 text-gray-600 cursor-not-allowed">
                      <ExternalLink className="w-5 h-5" />
                      <span className="text-sm font-medium">Demo</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

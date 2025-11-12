import { Award, Users, Code2, Rocket } from 'lucide-react';

export default function About() {
  const stats = [
    { icon: Code2, value: '100+', label: 'Smart Contracts' },
    { icon: Users, value: '8', label: 'Clients' },
    { icon: Award, value: '3', label: 'Years Experience' },
    { icon: Rocket, value: '20+', label: 'dApps Launched' },
  ];

  return (
    <section id="about" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto"></div>
        </div>

        <div className="grid gap-10 md:grid-cols-2 md:gap-12 items-center mb-14 sm:mb-16">
          <div className="space-y-6">
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              I'm a passionate blockchain developer specializing in building secure, scalable
              decentralized applications. With expertise across multiple blockchain ecosystems,
              I help bring innovative Web3 ideas to life.
            </p>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              From writing optimized Solidity smart contracts to architecting complex DeFi protocols,
              I combine deep technical knowledge with a user-first approach to create exceptional
              blockchain solutions.
            </p>
            <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
              My work spans DeFi, NFTs, DAOs, and custom blockchain solutions. I'm committed to
              advancing the decentralized web through clean code, rigorous testing, and innovative
              problem-solving.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6">
            {stats.map((stat, index) => (
              <div
                key={index}
                className="bg-gradient-to-br from-slate-800 to-slate-900 p-5 sm:p-6 rounded-xl border border-violet-500/30 hover:border-violet-400/60 transition-all duration-300 hover:shadow-lg hover:shadow-violet-500/20"
              >
                <stat.icon className="w-7 h-7 sm:w-8 sm:h-8 text-violet-400 mb-3 sm:mb-4" />
                <div className="text-2xl sm:text-3xl font-bold text-white mb-1 sm:mb-2">{stat.value}</div>
                <div className="text-gray-400 text-xs sm:text-sm">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

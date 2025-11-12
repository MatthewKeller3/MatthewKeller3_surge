import { Code2, Wrench, Database, Shield } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Smart Contract Development',
      skills: ['Solidity', 'Rust', 'Vyper', 'Hardhat', 'Foundry', 'Truffle', 'Waffle', 'EVM', 'ERC-20'],
    },
    {
      icon: Wrench,
      title: 'Blockchain Platforms',
      skills: ['Ethereum', 'Solana', 'Polygon', 'Binance Smart Chain', 'Arbitrum', 'Optimism'],
    },
    {
      icon: Database,
      title: 'Web3 Development',
      skills: ['Web3.js', 'Ethers.js', 'IPFS', 'The Graph', 'Chainlink', 'Moralis', 'Next.js'],
    },
    {
      icon: Shield,
      title: 'Security & Testing',
      skills: ['OpenZeppelin', 'Slither', 'MythX', 'Unit Testing', 'Integration Testing', 'Auditing'],
    },
  ];

  return (
    <section id="skills" className="py-16 sm:py-20 md:py-24 px-4 sm:px-6 bg-slate-900/50">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Technical Skills
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-violet-500 mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 sm:p-8 rounded-xl border border-violet-500/30 hover:border-violet-400/60 transition-all duration-300 hover:shadow-xl hover:shadow-violet-500/10"
            >
              <div className="flex items-center gap-4 mb-6">
                <div className="p-3 bg-violet-500/10 rounded-lg">
                  <category.icon className="w-6 h-6 text-violet-400" />
                </div>
                <h3 className="text-xl font-bold text-white">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2 sm:gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className="px-3 py-1.5 sm:px-4 sm:py-2 bg-slate-700/50 text-gray-300 rounded-lg text-xs sm:text-sm font-medium hover:bg-violet-500/20 hover:text-violet-400 transition-all duration-300"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

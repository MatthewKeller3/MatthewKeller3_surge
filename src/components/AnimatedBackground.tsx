export default function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10">
      <div className="absolute inset-0 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950"></div>

      <div className="absolute inset-0 hex-pattern opacity-30"></div>

      <svg className="absolute inset-0 w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(34, 211, 238, 0.2)" />
            <stop offset="50%" stopColor="rgba(139, 92, 246, 0.2)" />
            <stop offset="100%" stopColor="rgba(34, 211, 238, 0.1)" />
          </linearGradient>

          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <path
          d="M 0,100 Q 250,50 500,75 T 1000,100 L 1000,0 L 0,0 Z"
          fill="url(#grad1)"
          className="animate-pulse-glow"
          style={{ animationDelay: '0s' }}
        />

        <path
          d="M 0,150 Q 300,80 600,120 T 1200,150 L 1200,0 L 0,0 Z"
          fill="url(#grad1)"
          className="animate-pulse-glow"
          style={{ animationDelay: '0.5s' }}
          opacity="0.7"
        />

        <circle
          cx="20%"
          cy="20%"
          r="150"
          fill="none"
          stroke="rgba(34, 211, 238, 0.1)"
          strokeWidth="1"
          filter="url(#glow)"
          className="animate-spin-slow"
        />

        <circle
          cx="20%"
          cy="20%"
          r="100"
          fill="none"
          stroke="rgba(139, 92, 246, 0.15)"
          strokeWidth="1"
          filter="url(#glow)"
          className="animate-spin-slow"
          style={{ animationDirection: 'reverse', animationDuration: '25s' }}
        />

        <circle
          cx="80%"
          cy="70%"
          r="180"
          fill="none"
          stroke="rgba(34, 211, 238, 0.08)"
          strokeWidth="1"
          filter="url(#glow)"
          className="animate-spin-slow"
          style={{ animationDelay: '5s' }}
        />

        <circle
          cx="80%"
          cy="70%"
          r="130"
          fill="none"
          stroke="rgba(139, 92, 246, 0.12)"
          strokeWidth="1"
          filter="url(#glow)"
          className="animate-spin-slow"
          style={{ animationDelay: '5s', animationDirection: 'reverse', animationDuration: '30s' }}
        />

        <line
          x1="0"
          y1="50%"
          x2="100%"
          y2="50%"
          stroke="rgba(34, 211, 238, 0.05)"
          strokeWidth="1"
        />
        <line
          x1="20%"
          y1="0"
          x2="20%"
          y2="100%"
          stroke="rgba(139, 92, 246, 0.05)"
          strokeWidth="1"
        />
        <line
          x1="80%"
          y1="0"
          x2="80%"
          y2="100%"
          stroke="rgba(34, 211, 238, 0.05)"
          strokeWidth="1"
        />
      </svg>

      <div className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl animate-pulse-glow"></div>
      <div className="absolute bottom-32 right-20 w-96 h-96 bg-violet-500/5 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/3 w-80 h-80 bg-blue-500/3 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '2s' }}></div>

      <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-70"></div>
    </div>
  );
}

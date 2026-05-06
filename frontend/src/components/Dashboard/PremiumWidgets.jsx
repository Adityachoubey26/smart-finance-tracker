import { motion } from 'framer-motion';

export const GlowCard = ({ children, className = "" }) => (
  <motion.div 
    whileHover={{ y: -5, scale: 1.01 }}
    className={`glow-card glass rounded-3xl p-8 transition-all duration-300 ${className}`}
  >
    {children}
  </motion.div>
);

export const HealthScore = ({ score }) => {
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  return (
    <div className="relative flex flex-col items-center">
      <svg className="w-40 h-40 transform -rotate-90">
        <circle
          cx="80"
          cy="80"
          r={radius}
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          className="text-border-main"
        />
        <motion.circle
          cx="80"
          cy="80"
          r={radius}
          stroke="currentColor"
          strokeWidth="12"
          fill="transparent"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          className="text-primary"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-4xl font-black text-text-main">{score}</span>
        <span className="text-[10px] uppercase tracking-widest font-bold text-text-dim">Health</span>
      </div>
    </div>
  );
};

export const AIInsight = ({ title, desc, type = 'info' }) => {
  const colors = {
    info: 'bg-accent/10 text-accent border-accent/20',
    warning: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
    success: 'bg-primary/10 text-primary border-primary/20',
  };

  return (
    <div className={`p-5 rounded-2xl border ${colors[type]} mb-4 last:mb-0 transition-colors duration-500`}>
      <h4 className="text-sm font-bold mb-1">{title}</h4>
      <p className="text-xs opacity-80 leading-relaxed">{desc}</p>
    </div>
  );
};

export const BudgetRing = ({ category, spent, limit }) => {
  const percent = Math.min((spent / limit) * 100, 100);
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-[10px] font-black uppercase tracking-widest">
        <span className="text-text-dim">{category}</span>
        <span className={percent > 90 ? 'text-rose-400' : 'text-text-main'}>{percent.toFixed(0)}%</span>
      </div>
      <div className="h-2 w-full bg-bg-main/50 rounded-full overflow-hidden border border-border-main">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${percent}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
          className={`h-full rounded-full ${percent > 90 ? 'bg-rose-500' : 'bg-primary'} shadow-[0_0_10px_var(--primary-glow)]`}
        />
      </div>
    </div>
  );
};

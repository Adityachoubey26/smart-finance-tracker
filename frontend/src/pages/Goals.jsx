import { GlowCard } from '../components/Dashboard/PremiumWidgets';
import { Target, Sparkles } from 'lucide-react';

const Goals = () => (
  <div className="space-y-10">
    <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
      Goals <Target className="text-primary w-8 h-8" />
    </h1>
    <GlowCard className="h-96 flex flex-col items-center justify-center text-center">
      <div className="p-6 bg-primary/10 rounded-full mb-6">
        <Sparkles className="w-12 h-12 text-primary" />
      </div>
      <h2 className="text-2xl font-black mb-2">Financial Goals</h2>
      <p className="text-text-dim max-w-sm">Set and track your savings goals. This feature is currently under development.</p>
    </GlowCard>
  </div>
);

export default Goals;

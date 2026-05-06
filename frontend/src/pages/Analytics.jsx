import { GlowCard } from '../components/Dashboard/PremiumWidgets';
import { BarChart3, TrendingUp, Zap } from 'lucide-react';

const Analytics = () => (
  <div className="space-y-10">
    <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
      Analytics <BarChart3 className="text-primary w-8 h-8" />
    </h1>
    <GlowCard className="h-96 flex flex-col items-center justify-center text-center">
      <div className="p-6 bg-primary/10 rounded-full mb-6">
        <TrendingUp className="w-12 h-12 text-primary" />
      </div>
      <h2 className="text-2xl font-black mb-2">Coming Soon</h2>
      <p className="text-text-dim max-w-sm">We are building deep-dive analytics to give you more insights into your wealth.</p>
    </GlowCard>
  </div>
);

export default Analytics;

import { GlowCard } from '../components/Dashboard/PremiumWidgets';
import { Settings as SettingsIcon, Shield } from 'lucide-react';

const Settings = () => (
  <div className="space-y-10">
    <h1 className="text-4xl font-black tracking-tight flex items-center gap-3">
      Settings <SettingsIcon className="text-primary w-8 h-8" />
    </h1>
    <GlowCard className="h-96 flex flex-col items-center justify-center text-center">
      <div className="p-6 bg-primary/10 rounded-full mb-6">
        <Shield className="w-12 h-12 text-primary" />
      </div>
      <h2 className="text-2xl font-black mb-2">Configuration</h2>
      <p className="text-text-dim max-w-sm">Manage your account preferences and security settings here soon.</p>
    </GlowCard>
  </div>
);

export default Settings;

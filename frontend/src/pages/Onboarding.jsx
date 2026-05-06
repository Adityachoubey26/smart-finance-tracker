import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Wallet, Target, Rocket, CheckCircle2, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';

const Onboarding = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    name: '',
    currency: 'USD',
    goal: 'save',
  });
  const navigate = useNavigate();

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
    else {
      toast.success('Setup complete! Welcome to the future of finance.');
      navigate('/dashboard');
    }
  };

  const steps = [
    {
      id: 1,
      title: 'Complete your profile',
      subtitle: 'Tell us a bit about yourself',
      icon: User,
      content: (
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-dim mb-2">Display Name</label>
            <input
              type="text"
              className="glass-input"
              placeholder="e.g. John Doe"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
        </div>
      ),
    },
    {
      id: 2,
      title: 'Set your currency',
      subtitle: 'Your primary currency for tracking',
      icon: Wallet,
      content: (
        <div className="grid grid-cols-2 gap-4">
          {['USD', 'EUR', 'GBP', 'INR'].map((curr) => (
            <button
              key={curr}
              onClick={() => setFormData({ ...formData, currency: curr })}
              className={`p-4 rounded-xl border transition-all ${
                formData.currency === curr ? 'bg-primary/10 border-primary text-primary' : 'bg-white/5 border-white/5 text-text-dim'
              }`}
            >
              {curr}
            </button>
          ))}
        </div>
      ),
    },
    {
      id: 3,
      title: 'Define your goal',
      subtitle: 'What do you want to achieve?',
      icon: Target,
      content: (
        <div className="space-y-3">
          {[
            { id: 'save', label: 'Save Money', desc: 'Reduce expenses and build savings' },
            { id: 'invest', label: 'Invest Wealth', desc: 'Grow your assets over time' },
            { id: 'track', label: 'Simple Tracking', desc: 'Monitor where your money goes' },
          ].map((goal) => (
            <button
              key={goal.id}
              onClick={() => setFormData({ ...formData, goal: goal.id })}
              className={`w-full p-4 rounded-xl border flex items-center gap-4 text-left transition-all ${
                formData.goal === goal.id ? 'bg-primary/10 border-primary' : 'bg-white/5 border-white/5'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center ${formData.goal === goal.id ? 'bg-primary text-white' : 'bg-white/10 text-text-dim'}`}>
                <CheckCircle2 size={20} />
              </div>
              <div>
                <p className={`font-medium ${formData.goal === goal.id ? 'text-white' : 'text-text-dim'}`}>{goal.label}</p>
                <p className="text-xs text-text-dim">{goal.desc}</p>
              </div>
            </button>
          ))}
        </div>
      ),
    },
  ];

  const CurrentIcon = steps[step - 1].icon;

  return (
    <div className="min-h-screen bg-bg-main flex items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decor */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full glass p-8 rounded-[2.5rem] relative z-10"
      >
        <div className="flex justify-between items-center mb-10">
          <div className="flex gap-1.5">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-500 ${
                  s === step ? 'w-8 bg-primary' : 'w-2 bg-white/10'
                }`}
              />
            ))}
          </div>
          <Rocket className="text-primary animate-pulse" size={24} />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="mb-8"
          >
            <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-6">
              <CurrentIcon className="text-primary w-8 h-8" />
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">{steps[step - 1].title}</h2>
            <p className="text-text-dim mb-8">{steps[step - 1].subtitle}</p>
            {steps[step - 1].content}
          </motion.div>
        </AnimatePresence>

        <button
          onClick={handleNext}
          className="auth-btn w-full mt-6"
        >
          {step === 3 ? 'Get Started' : 'Next Step'} <ChevronRight size={20} />
        </button>
      </motion.div>
    </div>
  );
};

export default Onboarding;

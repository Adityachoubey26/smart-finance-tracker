import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  ChevronRight, 
  Sparkles,
  PieChart as PieIcon,
  Smartphone,
  Globe
} from 'lucide-react';

const FeatureCard = ({ icon: Icon, title, desc, delay }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay }}
    whileHover={{ y: -10 }}
    className="p-8 glass rounded-[40px] border border-white/5 hover:bg-white/5 transition-all group"
  >
    <div className="w-16 h-16 bg-primary/10 rounded-3xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
      <Icon className="w-8 h-8 text-primary" />
    </div>
    <h3 className="text-2xl font-black mb-4 tracking-tight">{title}</h3>
    <p className="text-slate-400 leading-relaxed font-medium">{desc}</p>
  </motion.div>
);

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-bg-main overflow-hidden">
      {/* Background Blobs */}
      <div className="bg-blob blob-1 !opacity-20 !w-[800px] !h-[800px]"></div>
      <div className="bg-blob blob-2 !opacity-20 !w-[600px] !h-[600px] !bottom-0 !right-0 !left-auto"></div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 py-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center glass-dark px-8 py-4 rounded-[32px] border border-white/5">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-slate-900" />
            </div>
            <span className="text-xl font-black tracking-tighter">SmartFinance</span>
          </div>
          <div className="hidden md:flex items-center gap-10">
            {['Features', 'Analytics', 'Security', 'Pricing'].map(item => (
              <a key={item} href={`#${item.toLowerCase()}`} className="text-sm font-bold text-slate-400 hover:text-white transition-colors">{item}</a>
            ))}
          </div>
          <Link to="/login" className="px-6 py-2.5 bg-primary text-slate-900 rounded-2xl font-black text-sm hover:scale-105 active:scale-95 transition-all">
            Enter App
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-48 pb-32 px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center gap-2 px-4 py-2 glass rounded-full border border-primary/20 text-primary text-xs font-black uppercase tracking-widest mb-10"
          >
            <Zap className="w-4 h-4 fill-primary" />
            The Future of Finance is Here
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-10"
          >
            Manage Wealth <br />
            <span className="bg-gradient-to-r from-primary via-accent to-purple-500 bg-clip-text text-transparent">
              With Intelligence.
            </span>
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-xl text-slate-400 max-w-2xl mx-auto mb-12 font-medium leading-relaxed"
          >
            Experience the next generation of personal finance tracking. Built for clarity, powered by speed, designed for you.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
          >
            <Link 
              to="/signup" 
              className="w-full sm:w-auto px-10 py-5 bg-primary text-slate-900 rounded-[24px] font-black text-lg flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-[0_0_30px_rgba(16,185,129,0.4)]"
            >
              Start Your Journey
              <ChevronRight className="w-5 h-5" />
            </Link>
            <a href="#features" className="w-full sm:w-auto px-10 py-5 glass border border-white/10 rounded-[24px] font-black text-lg hover:bg-white/5 transition-all">
              Watch Demo
            </a>
          </motion.div>

          {/* Hero App Mockup */}
          <motion.div 
            initial={{ opacity: 0, y: 100 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="mt-24 relative"
          >
            <div className="absolute inset-0 bg-primary/20 blur-[120px] rounded-full -z-10 transform scale-75"></div>
            <div className="glass rounded-[40px] border border-white/10 p-4 shadow-2xl">
              <div className="bg-slate-900/80 rounded-[32px] aspect-video flex items-center justify-center overflow-hidden border border-white/5">
                <img 
                  src="https://images.unsplash.com/photo-1642790103517-1810759553a9?q=80&w=2000&auto=format&fit=crop" 
                  alt="Dashboard Preview" 
                  className="w-full h-full object-cover opacity-60 grayscale hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                   <div className="p-8 glass-dark rounded-[40px] border border-white/10 flex flex-col items-center">
                      <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mb-4">
                        <TrendingUp className="w-10 h-10 text-primary" />
                      </div>
                      <p className="text-2xl font-black">AI Insights Live</p>
                   </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-32 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Engineered for Excellence</h2>
            <p className="text-slate-500 font-bold uppercase tracking-widest">Powerful features for modern portfolios</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon={Zap} 
              title="Lightning Fast" 
              desc="Experience instantaneous updates and real-time synchronization across all your financial records."
              delay={0.1}
            />
            <FeatureCard 
              icon={ShieldCheck} 
              title="Bank-Grade Security" 
              desc="Your data is encrypted and secured with the highest industry standards. Privacy is our priority."
              delay={0.2}
            />
            <FeatureCard 
              icon={PieIcon} 
              title="Deep Analytics" 
              desc="Understand your spending patterns with interactive charts and AI-driven portfolio insights."
              delay={0.3}
            />
            <FeatureCard 
              icon={Smartphone} 
              title="Mobile First" 
              desc="A truly responsive experience designed to work perfectly on any device, anywhere in the world."
              delay={0.4}
            />
            <FeatureCard 
              icon={Globe} 
              title="Multi-Currency" 
              desc="Track your global assets and transactions in any currency with automatic exchange rates."
              delay={0.5}
            />
            <FeatureCard 
              icon={Sparkles} 
              title="Premium Themes" 
              desc="Personalize your workspace with a suite of professionally designed premium fintech themes."
              delay={0.6}
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="glass rounded-[60px] p-12 md:p-24 text-center relative overflow-hidden border border-primary/20">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] -z-10"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/10 blur-[80px] -z-10"></div>
            
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-8">Ready to transform your finances?</h2>
            <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto">Join thousands of users who are already tracking their wealth with intelligence. Start your free trial today.</p>
            <Link to="/signup" className="px-12 py-6 bg-primary text-slate-900 rounded-[32px] font-black text-xl hover:scale-105 active:scale-95 transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)]">
              Get Started for Free
            </Link>
          </div>
        </div>
      </section>

      <footer className="py-20 px-6 border-t border-white/5">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary rounded-xl flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-slate-900" />
            </div>
            <span className="text-xl font-black tracking-tighter">SmartFinance</span>
          </div>
          <div className="flex gap-8 text-sm font-bold text-slate-500">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
          </div>
          <p className="text-slate-600 text-sm font-medium">© 2026 SmartFinance. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;

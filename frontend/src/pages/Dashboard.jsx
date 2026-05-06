import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  TrendingDown, 
  Wallet, 
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Zap,
  Sparkles,
  PieChart as PieIcon,
  Calendar
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  Tooltip,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid
} from 'recharts';
import TransactionModal from '../components/Transactions/TransactionModal';
import { GlowCard, HealthScore, AIInsight, BudgetRing } from '../components/Dashboard/PremiumWidgets';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    categoryStats: {}
  });
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user } = useAuth();

  const fetchStats = async () => {
    try {
      const { data } = await axios.get('/api/transactions/stats');
      setStats(data);
    } catch (error) {
      console.error('Error fetching stats', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchStats();
  }, [user]);

  const pieData = Object.entries(stats.categoryStats).map(([name, value]) => ({ name, value }));
  
  const COLORS = [
    'var(--primary)',
    'var(--accent)',
    '#f59e0b',
    '#ef4444',
    '#8b5cf6',
    '#ec4899'
  ];

  const trendData = [
    { name: 'Mon', income: 4000, expense: 2400 },
    { name: 'Tue', income: 3000, expense: 1398 },
    { name: 'Wed', income: 2000, expense: 9800 },
    { name: 'Thu', income: 2780, expense: 3908 },
    { name: 'Fri', income: 1890, expense: 4800 },
    { name: 'Sat', income: 2390, expense: 3800 },
    { name: 'Sun', income: 3490, expense: 4300 },
  ];

  if (loading) return (
    <div className="flex items-center justify-center min-h-[60vh]">
      <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin"></div>
    </div>
  );

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
        <div>
          <h1 className="text-5xl font-black tracking-tighter flex items-center gap-4">
            Dashboard <Sparkles className="text-primary w-10 h-10 animate-pulse" />
          </h1>
          <p className="text-text-dim mt-2 font-bold uppercase tracking-widest text-xs">Real-time Financial Intelligence</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="group bg-primary text-bg-main px-10 py-5 rounded-[24px] font-black flex items-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary-glow"
        >
          <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
          Add Record
        </button>
      </div>

      <TransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={fetchStats} 
      />

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <GlowCard className="lg:col-span-2 relative overflow-hidden group border-primary/20 bg-primary/5">
          <div className="absolute top-0 right-0 p-10 opacity-5 group-hover:opacity-10 transition-opacity">
            <Wallet className="w-48 h-48 text-primary" />
          </div>
          <div className="relative z-10">
            <p className="text-text-dim font-black uppercase tracking-[0.2em] text-[10px] mb-4">Current Liquidity</p>
            <h2 className="text-7xl font-black tracking-tighter text-text-main">${stats.balance.toLocaleString()}</h2>
            <div className="mt-10 grid grid-cols-2 gap-6">
              <div className="p-6 rounded-3xl bg-white/5 border border-white/5">
                <p className="text-[10px] font-black text-primary uppercase tracking-widest mb-2">Income</p>
                <p className="text-2xl font-black text-text-main">${stats.totalIncome.toLocaleString()}</p>
              </div>
              <div className="p-6 rounded-3xl bg-white/5 border border-white/5">
                <p className="text-[10px] font-black text-rose-500 uppercase tracking-widest mb-2">Expense</p>
                <p className="text-2xl font-black text-text-main">${stats.totalExpense.toLocaleString()}</p>
              </div>
            </div>
          </div>
        </GlowCard>

        <GlowCard className="flex items-center justify-center">
          <HealthScore score={85} />
        </GlowCard>

        <GlowCard>
          <div className="flex justify-between items-center mb-8">
            <h3 className="font-black uppercase tracking-widest text-[10px] text-text-dim">Smart Assistant</h3>
            <Zap className="text-primary w-5 h-5" />
          </div>
          <div className="space-y-4">
            <AIInsight 
              title="Optimization Found" 
              desc="Switching your 'Bills' payment to auto-pay could save you $15 in late fees."
              type="info"
            />
            <AIInsight 
              title="Budget Warning" 
              desc="You are approaching 90% of your 'Food' budget for May."
              type="warning"
            />
          </div>
        </GlowCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <GlowCard className="lg:col-span-2">
          <div className="flex justify-between items-center mb-12">
            <div>
              <h3 className="text-2xl font-black tracking-tight text-text-main">Cashflow Trends</h3>
              <p className="text-[10px] text-text-dim font-black uppercase tracking-widest mt-1">7-Day Performance</p>
            </div>
            <div className="flex gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/5">
              <button className="px-5 py-2 text-[10px] font-black rounded-xl bg-primary text-bg-main uppercase tracking-widest transition-all">Weekly</button>
              <button className="px-5 py-2 text-[10px] font-black rounded-xl text-text-dim hover:text-text-main uppercase tracking-widest transition-all">Monthly</button>
            </div>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData}>
                <defs>
                  <linearGradient id="colorPrimary" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--primary)" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorAccent" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--border-main)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'var(--text-dim)', fontSize: 10, fontWeight: 700}} dy={10} />
                <YAxis axisLine={false} tickLine={false} tick={{fill: 'var(--text-dim)', fontSize: 10, fontWeight: 700}} />
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--bg-sidebar)', 
                    border: '1px solid var(--border-main)', 
                    borderRadius: '20px',
                    backdropFilter: 'blur(10px)'
                  }} 
                />
                <Area type="monotone" dataKey="income" stroke="var(--primary)" strokeWidth={4} fillOpacity={1} fill="url(#colorPrimary)" />
                <Area type="monotone" dataKey="expense" stroke="var(--accent)" strokeWidth={4} fillOpacity={1} fill="url(#colorAccent)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlowCard>

        <GlowCard>
          <div className="flex justify-between items-center mb-10">
            <h3 className="font-black tracking-tight text-2xl text-text-main">Structure</h3>
            <PieIcon className="text-text-dim w-6 h-6" />
          </div>
          <div className="h-56 mb-10">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData.length > 0 ? pieData : [{ name: 'Empty', value: 1 }]}
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={10}
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                  ))}
                  {pieData.length === 0 && <Cell fill="var(--border-main)" stroke="none" />}
                </Pie>
                <Tooltip 
                  contentStyle={{
                    backgroundColor: 'var(--bg-sidebar)', 
                    border: '1px solid var(--border-main)', 
                    borderRadius: '16px'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-5">
            {pieData.slice(0, 4).map((item, index) => (
              <BudgetRing 
                key={item.name}
                category={item.name}
                spent={item.value}
                limit={item.value * 1.5}
              />
            ))}
          </div>
        </GlowCard>
      </div>

      <GlowCard>
          <div className="flex items-center justify-between mb-10">
             <div className="flex items-center gap-4">
                <div className="p-3 bg-primary/10 rounded-2xl">
                  <Calendar className="text-primary w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-black tracking-tight text-xl text-text-main">Financial Momentum</h3>
                  <p className="text-[10px] text-text-dim font-black uppercase tracking-widest mt-0.5">30-Day Activity Heatmap</p>
                </div>
             </div>
          </div>
          <div className="flex gap-2.5 flex-wrap justify-start">
            {[...Array(35)].map((_, i) => {
              const intensity = Math.random();
              return (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.01 }}
                  whileHover={{ scale: 1.2, zIndex: 10 }}
                  className="w-10 h-10 rounded-xl cursor-pointer border border-white/5"
                  style={{ 
                    backgroundColor: intensity > 0.3 ? `var(--primary)` : 'var(--bg-main)',
                    opacity: intensity > 0.3 ? intensity : 0.1
                  }}
                />
              );
            })}
          </div>
      </GlowCard>
    </div>
  );
};

export default Dashboard;

import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  LayoutDashboard, 
  ReceiptIndianRupee, 
  BarChart3, 
  Settings, 
  LogOut, 
  Menu, 
  X,
  Bell,
  Palette,
  Check,
  Target,
  Clock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import AIChat from '../components/Dashboard/AIChat';

const DashboardLayout = ({ children }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isThemePanelOpen, setIsThemePanelOpen] = useState(false);
  const { user, logout } = useAuth();
  const { theme, setTheme, themes } = useTheme();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { name: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { name: 'Transactions', icon: ReceiptIndianRupee, path: '/transactions' },
    { name: 'Analytics', icon: BarChart3, path: '/analytics' },
    { name: 'Goals', icon: Target, path: '/goals' },
    { name: 'Settings', icon: Settings, path: '/settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-bg-main text-text-main relative selection:bg-primary selection:text-bg-main transition-colors duration-500">
      {/* Dynamic Background Engine */}
      <div className="bg-blob blob-1"></div>
      <div className="bg-blob blob-2"></div>
      <div className="bg-blob blob-3"></div>
      
      {/* Mobile Header */}
      <header className="lg:hidden glass border-b border-border-main px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <h1 className="text-xl font-black tracking-tighter text-primary">SmartFinance</h1>
        <button onClick={() => setIsSidebarOpen(true)} className="p-2 hover:bg-primary/10 rounded-xl transition-colors">
          <Menu className="w-6 h-6 text-primary" />
        </button>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className={`
          fixed inset-y-0 left-0 z-50 w-80 sidebar-glass transform transition-transform duration-500 ease-in-out lg:relative lg:translate-x-0
          ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'}
        `}>
          <div className="h-full flex flex-col p-8">
            <div className="flex justify-between items-center mb-12">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center shadow-lg shadow-primary-glow">
                  <BarChart3 className="w-6 h-6 text-bg-main" />
                </div>
                <h1 className="text-2xl font-black tracking-tighter">SmartFinance</h1>
              </div>
              <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 hover:bg-primary/10 rounded-xl">
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex-1 space-y-2">
              {menuItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link 
                    key={item.name} 
                    to={item.path}
                    className={`
                      flex items-center gap-4 px-5 py-4 rounded-2xl transition-all relative group
                      ${isActive ? 'bg-primary/10 text-primary' : 'text-text-dim hover:text-text-main hover:bg-white/5'}
                    `}
                  >
                    {isActive && (
                      <motion.div 
                        layoutId="sidebarActive"
                        className="absolute left-0 w-1.5 h-6 bg-primary rounded-full shadow-[0_0_10px_var(--primary-glow)]"
                      />
                    )}
                    <item.icon className={`w-5 h-5 ${isActive ? 'text-primary' : 'group-hover:scale-110 transition-transform'}`} />
                    <span className="font-bold tracking-tight">{item.name}</span>
                  </Link>
                );
              })}
            </nav>

            {/* Profile & Settings Section */}
            <div className="mt-auto pt-8 space-y-4">
              <button 
                onClick={() => setIsThemePanelOpen(true)}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-primary/5 border border-primary/10 text-text-dim hover:text-primary transition-all group"
              >
                <div className="flex items-center gap-3">
                  <Palette className="w-5 h-5" />
                  <span className="font-bold text-sm uppercase tracking-widest">Themes</span>
                </div>
                <div className="w-4 h-4 rounded-full border-2 border-primary" style={{ backgroundColor: themes.find(t => t.id === theme)?.color }}></div>
              </button>

              <div className="p-5 rounded-[28px] glass border border-white/5">
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative">
                    <img src={user?.avatar} alt={user?.name} className="w-12 h-12 rounded-2xl object-cover border border-white/10" />
                    <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-primary rounded-full border-4 border-bg-sidebar"></div>
                  </div>
                  <div className="overflow-hidden">
                    <p className="font-black text-sm truncate">{user?.name}</p>
                    <p className="text-[10px] font-bold text-text-dim uppercase tracking-widest truncate">{user?.email}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <button className="p-3 bg-white/5 hover:bg-white/10 rounded-xl transition-all flex items-center justify-center">
                    <Settings className="w-4 h-4 text-text-dim" />
                  </button>
                  <button 
                    onClick={handleLogout}
                    className="p-3 bg-white/5 hover:bg-rose-500/10 hover:text-rose-400 rounded-xl transition-all flex items-center justify-center"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </aside>

        {/* Content Area */}
        <main className="flex-1 min-h-screen p-6 md:p-10 lg:p-16 overflow-x-hidden">
          {/* Top Bar */}
          <div className="hidden lg:flex justify-between items-center mb-16">
            <div className="flex items-center gap-3 text-text-dim font-bold text-xs uppercase tracking-[0.2em]">
              <Clock className="w-4 h-4" />
              {new Date().toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
            </div>
            <div className="flex items-center gap-6">
               <div className="relative group">
                  <button className="p-3 glass rounded-2xl text-text-dim hover:text-primary transition-all">
                    <Bell className="w-5 h-5" />
                    <span className="absolute top-3 right-3 w-2.5 h-2.5 bg-rose-500 rounded-full border-2 border-bg-main shadow-[0_0_10px_rgba(244,63,94,0.5)]"></span>
                  </button>
               </div>
               <div className="flex items-center gap-4 pl-6 border-l border-border-main">
                  <div className="text-right">
                     <p className="text-xs font-black uppercase tracking-widest text-primary">Pro Plan</p>
                     <p className="text-sm font-black mt-0.5">{user?.name.split(' ')[0]}</p>
                  </div>
                  <img src={user?.avatar} alt={user?.name} className="w-12 h-12 rounded-2xl border border-white/10" />
               </div>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.02, y: -10 }}
              transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Theme Panel */}
      <AnimatePresence>
        {isThemePanelOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsThemePanelOpen(false)}
              className="fixed inset-0 bg-black/80 backdrop-blur-md z-[60]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed inset-y-0 right-0 w-96 glass border-l border-border-main z-[70] p-10"
            >
              <div className="flex justify-between items-center mb-12">
                <div>
                   <h3 className="text-2xl font-black tracking-tight">Appearance</h3>
                   <p className="text-xs text-text-dim font-bold uppercase tracking-widest mt-1">Live Customization</p>
                </div>
                <button onClick={() => setIsThemePanelOpen(false)} className="p-3 hover:bg-white/5 rounded-2xl transition-colors">
                  <X className="w-6 h-6" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4">
                {themes.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTheme(t.id)}
                    className={`
                      group relative overflow-hidden w-full p-6 rounded-3xl border transition-all text-left
                      ${theme === t.id ? 'border-primary bg-primary/10 shadow-[0_0_20px_var(--primary-glow)]' : 'border-border-main bg-white/5 hover:border-white/20'}
                    `}
                  >
                    <div className="flex items-center gap-4 relative z-10">
                      <div className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg" style={{ backgroundColor: t.color }}>
                         {theme === t.id && <Check className="w-6 h-6 text-white" />}
                      </div>
                      <div>
                         <span className={`font-black text-sm uppercase tracking-widest ${theme === t.id ? 'text-primary' : 'text-text-main'}`}>
                            {t.name}
                         </span>
                         <p className="text-[10px] font-bold text-text-dim mt-0.5">Dynamic Color Palette</p>
                      </div>
                    </div>
                    {/* Animated background on hover */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  </button>
                ))}
              </div>

              <div className="mt-12 p-6 rounded-3xl glass-dark border border-white/5">
                 <h4 className="text-[10px] font-black uppercase tracking-widest text-text-dim mb-4 text-center">Experimental</h4>
                 <button className="w-full py-4 rounded-2xl bg-white/5 border border-white/10 font-bold text-sm hover:bg-white/10 transition-all">
                    Custom Theme Creator
                 </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <AIChat />
    </div>
  );
};

export default DashboardLayout;

import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Plus, 
  Search, 
  Filter, 
  Trash2, 
  Edit2, 
  Calendar,
  Tag,
  ArrowUpRight,
  ArrowDownRight,
  Sparkles
} from 'lucide-react';
import { toast } from 'react-hot-toast';
import TransactionModal from '../components/Transactions/TransactionModal';
import { GlowCard } from '../components/Dashboard/PremiumWidgets';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [search, setSearch] = useState('');
  const { user } = useAuth();

  const fetchTransactions = async () => {
    try {
      const { data } = await axios.get('/api/transactions');
      setTransactions(data);
    } catch (error) {
      toast.error('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) fetchTransactions();
  }, [user]);

  const handleDelete = async (id) => {
    if (window.confirm('Delete this transaction?')) {
      try {
        await axios.delete(`/api/transactions/${id}`);
        toast.success('Deleted');
        fetchTransactions();
      } catch (error) {
        toast.error('Delete failed');
      }
    }
  };

  const filteredTransactions = transactions.filter(t => 
    t.category.toLowerCase().includes(search.toLowerCase()) ||
    t.note?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div>
          <h1 className="text-5xl font-black tracking-tighter flex items-center gap-4">
            Ledger <Tag className="text-primary w-10 h-10" />
          </h1>
          <p className="text-text-dim mt-2 font-bold uppercase tracking-widest text-xs">Transaction History & Records</p>
        </div>
        <button 
          onClick={() => { setEditingTransaction(null); setIsModalOpen(true); }}
          className="group bg-primary text-bg-main px-10 py-5 rounded-[24px] font-black flex items-center justify-center gap-3 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-primary-glow"
        >
          <Plus className="w-6 h-6 group-hover:rotate-90 transition-transform" />
          New Entry
        </button>
      </div>

      <GlowCard className="p-4 md:p-5">
        <div className="flex flex-col md:flex-row gap-5 items-center justify-between">
          <div className="relative w-full md:w-[500px]">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-text-dim w-5 h-5" />
            <input 
              type="text"
              placeholder="Search category, note, or amount..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-bg-main/50 border border-border-main rounded-2xl py-4 pl-14 pr-6 text-text-main focus:border-primary outline-none transition-all font-bold text-sm"
            />
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <button className="flex-1 md:flex-none flex items-center justify-center gap-3 px-8 py-4 bg-bg-main/50 border border-border-main rounded-2xl text-text-dim hover:text-text-main hover:border-primary/30 transition-all font-black text-[10px] uppercase tracking-widest">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="flex-1 md:flex-none flex items-center justify-center gap-3 px-8 py-4 bg-bg-main/50 border border-border-main rounded-2xl text-text-dim hover:text-text-main hover:border-primary/30 transition-all font-black text-[10px] uppercase tracking-widest">
              <Calendar className="w-4 h-4" />
              Range
            </button>
          </div>
        </div>
      </GlowCard>

      <div className="space-y-5">
        <AnimatePresence mode="popLayout">
          {filteredTransactions.map((t, index) => (
            <motion.div
              layout
              key={t._id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: index * 0.05 }}
              className="group"
            >
              <div className="glass hover:bg-white/5 p-8 rounded-[32px] transition-all flex flex-col md:flex-row items-center justify-between gap-8 relative overflow-hidden">
                 <div className={`absolute left-0 top-0 bottom-0 w-2 ${t.type === 'income' ? 'bg-primary shadow-[0_0_15px_var(--primary-glow)]' : 'bg-rose-500 shadow-[0_0_15px_rgba(244,63,94,0.4)]'}`}></div>

                 <div className="flex items-center gap-8 w-full md:w-auto">
                    <div className={`p-5 rounded-2xl ${t.type === 'income' ? 'bg-primary/10 text-primary' : 'bg-rose-500/10 text-rose-400'}`}>
                       {t.type === 'income' ? <ArrowUpRight className="w-7 h-7" /> : <ArrowDownRight className="w-7 h-7" />}
                    </div>
                    <div>
                       <h4 className="font-black text-xl tracking-tight text-text-main">{t.category}</h4>
                       <p className="text-text-dim text-xs font-bold flex items-center gap-2 mt-1.5 uppercase tracking-widest">
                          <Calendar className="w-3.5 h-3.5" />
                          {new Date(t.date).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}
                       </p>
                    </div>
                 </div>

                 <div className="flex-1 w-full md:w-auto">
                    <p className="text-text-dim font-bold text-sm md:max-w-md truncate italic opacity-60">
                       {t.note || "No memo attached to this record."}
                    </p>
                 </div>

                 <div className="flex items-center gap-10 w-full md:w-auto justify-between md:justify-end">
                    <div className="text-right">
                       <p className={`text-3xl font-black tracking-tighter ${t.type === 'income' ? 'text-primary' : 'text-rose-400'}`}>
                          {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString()}
                       </p>
                       <p className="text-[10px] text-text-dim font-black uppercase tracking-[0.2em] mt-1 text-right">Settled</p>
                    </div>
                    <div className="flex gap-3">
                       <button 
                         onClick={() => { setEditingTransaction(t); setIsModalOpen(true); }}
                         className="p-4 bg-bg-main/50 hover:bg-primary/10 hover:text-primary rounded-2xl transition-all border border-border-main group-hover:border-primary/20"
                       >
                         <Edit2 className="w-5 h-5" />
                       </button>
                       <button 
                         onClick={() => handleDelete(t._id)}
                         className="p-4 bg-bg-main/50 hover:bg-rose-500/10 hover:text-rose-400 rounded-2xl transition-all border border-border-main group-hover:border-rose-500/20"
                       >
                         <Trash2 className="w-5 h-5" />
                       </button>
                    </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {filteredTransactions.length === 0 && !loading && (
          <div className="text-center py-40 glass rounded-[48px] border-dashed border-2 border-border-main">
            <div className="flex justify-center mb-8">
               <div className="p-8 bg-white/5 rounded-full border border-white/5 animate-pulse">
                  <Sparkles className="w-16 h-16 text-text-dim opacity-30" />
               </div>
            </div>
            <h3 className="text-3xl font-black text-text-dim tracking-tight">Vault Empty</h3>
            <p className="text-[10px] text-text-dim font-black uppercase tracking-[0.3em] mt-4">No records found matching criteria</p>
          </div>
        )}
      </div>

      <TransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
        onSave={fetchTransactions}
        initialData={editingTransaction}
      />
    </div>
  );
};

export default Transactions;

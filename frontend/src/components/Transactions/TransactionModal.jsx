import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { toast } from 'react-hot-toast';

const TransactionModal = ({ isOpen, onClose, onSave, initialData = null }) => {
  const [formData, setFormData] = useState(initialData || {
    amount: '',
    type: 'expense',
    category: 'Others',
    note: '',
    date: new Date().toISOString().split('T')[0]
  });

  const categories = [
    'Food', 'Travel', 'Rent', 'Shopping', 'Bills', 
    'Entertainment', 'Health', 'Salary', 'Freelance', 'Others'
  ];

  const { user } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (initialData?._id) {
        await axios.put(`/api/transactions/${initialData._id}`, formData);
        toast.success('Transaction updated');
      } else {
        await axios.post('/api/transactions', formData);
        toast.success('Transaction added');
      }
      onSave();
      onClose();
    } catch (error) {
      toast.error('Failed to save transaction');
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-[100]"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 50 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 50 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-2rem)] max-w-md glass rounded-[40px] p-10 md:p-12 z-[101] shadow-2xl max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-10">
              <h3 className="text-3xl font-black tracking-tighter">{initialData ? 'Edit' : 'New'} Record</h3>
              <button onClick={onClose} className="p-3 hover:bg-white/5 rounded-2xl transition-colors">
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="flex bg-bg-main/50 p-2 rounded-2xl border border-border-main">
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, type: 'expense'})}
                  className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${formData.type === 'expense' ? 'bg-rose-500 text-white shadow-lg' : 'text-text-dim hover:text-text-main'}`}
                >
                  Expense
                </button>
                <button 
                  type="button"
                  onClick={() => setFormData({...formData, type: 'income'})}
                  className={`flex-1 py-3 rounded-xl font-black text-xs uppercase tracking-widest transition-all ${formData.type === 'income' ? 'bg-primary text-bg-main shadow-lg shadow-primary-glow' : 'text-text-dim hover:text-text-main'}`}
                >
                  Income
                </button>
              </div>

              <div className="space-y-3">
                <label className="text-text-dim text-xs font-black uppercase tracking-widest ml-1">Amount ($)</label>
                <input 
                  type="number"
                  required
                  value={formData.amount}
                  onChange={(e) => setFormData({...formData, amount: e.target.value})}
                  placeholder="0.00"
                  className="w-full bg-bg-main/50 border border-border-main rounded-2xl py-4 px-6 text-text-main focus:border-primary outline-none font-black text-xl tracking-tight"
                />
              </div>

              <div className="space-y-3">
                <label className="text-text-dim text-xs font-black uppercase tracking-widest ml-1">Category</label>
                <select 
                  value={formData.category}
                  onChange={(e) => setFormData({...formData, category: e.target.value})}
                  className="w-full bg-bg-main/50 border border-border-main rounded-2xl py-4 px-6 text-text-main focus:border-primary outline-none font-bold"
                >
                  {categories.map(c => <option key={c} value={c} className="bg-bg-sidebar">{c}</option>)}
                </select>
              </div>

              <div className="space-y-3">
                <label className="text-text-dim text-xs font-black uppercase tracking-widest ml-1">Date</label>
                <input 
                  type="date"
                  required
                  value={formData.date}
                  onChange={(e) => setFormData({...formData, date: e.target.value})}
                  className="w-full bg-bg-main/50 border border-border-main rounded-2xl py-4 px-6 text-text-main focus:border-primary outline-none font-bold"
                />
              </div>

              <div className="space-y-3">
                <label className="text-text-dim text-xs font-black uppercase tracking-widest ml-1">Notes</label>
                <textarea 
                  value={formData.note}
                  onChange={(e) => setFormData({...formData, note: e.target.value})}
                  placeholder="What was this for?"
                  className="w-full bg-bg-main/50 border border-border-main rounded-2xl py-4 px-6 text-text-main focus:border-primary outline-none h-28 resize-none font-medium"
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-primary text-bg-main font-black py-5 rounded-[24px] hover:scale-[1.02] active:scale-95 transition-all shadow-xl shadow-primary-glow"
              >
                {initialData ? 'Update' : 'Confirm'} Transaction
              </button>
            </form>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default TransactionModal;

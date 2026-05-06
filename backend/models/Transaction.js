import mongoose from 'mongoose';

const transactionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  amount: {
    type: Number,
    required: [true, 'Please add a positive or negative number']
  },
  type: {
    type: String,
    enum: ['income', 'expense'],
    required: [true, 'Please add a type (income or expense)']
  },
  category: {
    type: String,
    required: [true, 'Please add a category'],
    enum: [
      'Food', 'Travel', 'Rent', 'Shopping', 'Bills', 
      'Entertainment', 'Health', 'Salary', 'Freelance', 'Others'
    ]
  },
  note: {
    type: String,
    maxlength: [100, 'Note cannot be more than 100 characters']
  },
  date: {
    type: Date,
    default: Date.now
  },
  recurring: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

const Transaction = mongoose.model('Transaction', transactionSchema);
export default Transaction;

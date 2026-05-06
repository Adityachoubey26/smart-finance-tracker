import express from 'express';
import {
  addTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
  getAnalytics
} from '../controllers/transactionController.js';
import protect from '../middleware/authMiddleware.js';

const router = express.Router();

router.use(protect); // All transaction routes are protected

router.route('/')
  .get(getTransactions)
  .post(addTransaction);

router.route('/:id')
  .put(updateTransaction)
  .delete(deleteTransaction);

router.get('/analytics/overview', getAnalytics);

export default router;

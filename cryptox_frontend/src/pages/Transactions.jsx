import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import TransactionCard from '../components/Wallet/TransactionCard';
import { getUserTransactions } from '../services/TransactionServices';

const Transactions = () => {
  const [transactions, setTransactions] = useState([]);
  const user = useSelector((state) => state.auth);

  useEffect(() => {
    if (!user) return;

    getUserTransactions(user._id)
      .then((res) => setTransactions(res.data.data))
      .catch(console.error);
  }, [user]);

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Your Transactions</h2>
      <div className="space-y-4">
        {transactions.length === 0 ? (
          <p className="text-gray-500">No transactions yet.</p>
        ) : (
          transactions.map(txn => (
            <TransactionCard key={txn._id} transaction={txn} />
          ))
        )}
      </div>
    </div>
  );
};

export default Transactions;

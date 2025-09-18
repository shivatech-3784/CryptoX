// components/TransactionCard.jsx
import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';

const TransactionCard = ({ transaction }) => {
  const { coinName, type, amount, date } = transaction;

  const isBuy = type === 'buy';

  return (
    <div className={`flex justify-between items-center p-4 rounded-xl shadow-sm ${isBuy ? 'bg-green-50' : 'bg-red-50'}`}>
      <div>
        <div className="font-semibold">{coinName}</div>
        <div className="text-sm text-gray-500">{new Date(date).toLocaleString()}</div>
      </div>
      <div className="text-right">
        <div className={`flex items-center justify-end text-lg font-bold ${isBuy ? 'text-green-600' : 'text-red-600'}`}>
          {isBuy ? <ArrowUpRight className="w-5 h-5 mr-1" /> : <ArrowDownRight className="w-5 h-5 mr-1" />}
          ₹{amount}
        </div>
        <div className="text-xs text-gray-600 capitalize text-right">{type}</div>
      </div>
    </div>
  );
};

export default TransactionCard;

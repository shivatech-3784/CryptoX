// pages/Transaction.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getCoinDetailsBySlug } from '../services/coinServices';
import { buyOrSellCoins} from '../services/TransactionServices';

const Transaction = () => {
  const { coinId } = useParams();
  const [coin, setCoin] = useState(null);
  const [amount, setAmount] = useState('');

useEffect(() => {
  
    console.log("coinId from route param:", coinId);

  if (!coinId) {
    console.error("❌ No coinId provided in route params");
    return;
  }

  getCoinDetailsBySlug(coinId)
    .then((res) => {
      console.log(res.data);
      const raw = res.data.data;
      setCoin({
        _id: raw.id,
        name: raw.name,
        currentPrice: raw.market_data.current_price.inr,
      });
    })
    .catch(console.error);
}, [coinId]);


const handleTransaction = async (type) => {
  const amt = parseFloat(amount);
  if (!amt || amt <= 0) return alert('Enter valid amount');

  console.log('Sending transaction:', { type, coinId, coinName: coin.name, amount: amt });

  try {
    await buyOrSellCoins(type, coinId, coin.name, amt);
    alert(`${type === 'buy' ? 'Bought' : 'Sold'} ₹${amt} of ${coin.name}`);
    setAmount('');
  } catch (err) {
    console.error('Transaction error:', err.response?.data || err.message || err);
    alert('Transaction failed');
  }
};


  if (!coin) return <div className="p-6">Loading coin details...</div>;

  return (
    <div className="p-6 max-w-md mx-auto">
      <h2 className="text-2xl font-bold mb-4">Trade {coin.name}</h2>
      <p className="mb-2 text-gray-600">Current Price: ₹{coin.currentPrice}</p>
      <input
        type="number"
        placeholder="Enter amount (₹)"
        value={amount}
        onChange={(e) => setAmount(e.target.value)}
        className="w-full mb-4 border px-3 py-2 rounded"
      />
      <div className="flex gap-4">
        <button
          onClick={() => handleTransaction('buy')}
          className="bg-green-600 text-white px-4 py-2 rounded"
        >
          Buy
        </button>
        <button
          onClick={() => handleTransaction('sell')}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Sell
        </button>
      </div>
    </div>
  );
};

export default Transaction;

// pages/Coins.jsx
import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllCoins } from '../services/coinServices';

const Coins = () => {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    getAllCoins()
      .then((res) => {
        console.log("Fetched coins:", res.data.data); // Optional for debugging
        setCoins(res.data.data);
      })
      .catch(console.error);
  }, []);

  return (
    <div className="p-6 bg-gray-200 min-h-screen">
      <h2 className="text-3xl font-bold mb-6 text-center">Available Coins</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {coins.map((coin) => (
          <div
            key={coin.id}
            className="bg-white shadow-lg rounded-2xl p-5 flex flex-col gap-4 hover:shadow-xl transition duration-300"
          >
            <div className="flex items-center gap-4">
              <img
                src={coin.image || 'https://via.placeholder.com/40'}
                alt={coin.name}
                className="w-12 h-12 object-contain rounded-full"
              />
              <div>
                <h3 className="text-lg font-bold">{coin.name}</h3>
                <p className="text-sm text-gray-600">Symbol: {coin.symbol?.toUpperCase()}</p>
              </div>
            </div>

            <div className="flex justify-between items-center">
              <p className="text-gray-700 text-md">
                💰 <span className="font-medium">Current Price:</span> ₹
                {coin.currentPrice?.toLocaleString("en-IN") ?? "N/A"}
              </p>
              <Link
                to={`/transaction/${coin.coinId}`}
                className="px-4 py-1 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
              >
                Trade
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Coins;


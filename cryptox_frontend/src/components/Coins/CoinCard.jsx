import React from "react";

export default function CoinCard({ coin, onBuy, onSell }) {
  const {
    image,
    name,
    symbol,
    current_price,
    price_change_percentage_24h,
  } = coin;

  const isPositive = price_change_percentage_24h >= 0;

  return (
    <div className="bg-white rounded-2xl shadow-md p-4 hover:shadow-lg transition">
      <div className="flex items-center space-x-4">
        <img src={image} alt={name} className="w-10 h-10" />
        <div>
          <h2 className="text-lg font-semibold">{name}</h2>
          <p className="text-gray-500 uppercase text-sm">{symbol}</p>
        </div>
      </div>

      <div className="mt-4 space-y-1">
        <p className="text-gray-700">Price: ₹{current_price.toLocaleString()}</p>
        <p className={`text-sm font-medium ${isPositive ? 'text-green-600' : 'text-red-500'}`}>
          {isPositive ? '+' : ''}
          {price_change_percentage_24h.toFixed(2)}%
        </p>
      </div>

      <div className="mt-4 flex justify-between">
        <button
          onClick={() => onBuy(coin)}
          className="bg-blue-500 text-white px-4 py-1 rounded-full hover:bg-blue-600"
        >
          Buy
        </button>
        <button
          onClick={() => onSell(coin)}
          className="bg-red-500 text-white px-4 py-1 rounded-full hover:bg-red-600"
        >
          Sell
        </button>
      </div>
    </div>
  );
}

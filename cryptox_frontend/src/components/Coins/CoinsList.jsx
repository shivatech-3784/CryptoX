// CoinList.jsx - List of all coins
import React, { useEffect, useState } from "react";
import CoinCard from "./CoinCard";
import axios from "axios";

export default function CoinList({ onBuy, onSell }) {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const res = await axios.get(
          "https://api.coingecko.com/api/v3/coins/markets",
          {
            params: {
              vs_currency: "inr",
              order: "market_cap_desc",
              per_page: 20,
              page: 1,
              sparkline: false,
            },
          }
        );
        setCoins(res.data);
      } catch (err) {
        console.error("Failed to fetch coins", err);
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, []);

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Market Overview</h1>
      {loading ? (
        <p>Loading coins...</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {coins.map((coin) => (
            <CoinCard key={coin.id} coin={coin} onBuy={onBuy} onSell={onSell} />
          ))}
        </div>
      )}
    </div>
  );
}

import React, { useEffect, useState } from 'react';
import { Line, Pie } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LineElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from 'chart.js';
import { useWallet } from '../hooks/useWallet';

ChartJS.register(LineElement, ArcElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend);

const Dashboard = () => {
  const { wallet, transactions, handleAddFunds, handleWithdrawFunds } = useWallet();
  const [prices, setPrices] = useState({});

  const fetchPrices = async (coinIds) => {
    if (coinIds.length === 0) return {};
    const ids = coinIds.join(',');
    try {
      const res = await fetch(`https://api.coingecko.com/api/v3/simple/price?ids=${ids}&vs_currencies=inr`);
      return await res.json();
    } catch (err) {
      console.error('Error fetching prices:', err);
      return {};
    }
  };

  useEffect(() => {
    const coinIds = wallet.coins.map(c => c.coinId);
    fetchPrices(coinIds).then(setPrices);
  }, [wallet.coins]);

  const totalCoinValue = wallet.coins.reduce((sum, c) => sum + (c.quantity || 0) * (prices[c.coinId]?.inr || 0), 0);
  const totalPortfolioValue = (wallet.balance || 0) + totalCoinValue;

  const alerts = ['BTC dropped 5%', 'Order failed: ETH'];
  const topGainers = ['TON +12%', 'SOL +9%', 'MATIC +6%'];
  const topLosers = ['DOGE -5%', 'SHIB -4%', 'XRP -3%'];
  const trending = ['BTC', 'ETH', 'DOGE'];

  const lineChartData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
    datasets: [{ label: 'Portfolio Value', data: [100000, 105000, 110000, 115000, totalPortfolioValue], borderColor: 'rgb(59 130 246)', fill: false }]
  };

  const pieChartData = {
    labels: wallet.coins.map(c => c.coinName || 'Unknown'),
    datasets: [{ label: 'Asset Allocation', data: wallet.coins.map(c => (c.quantity || 0) * (prices[c.coinId]?.inr || 0)), backgroundColor: ['#f87171', '#60a5fa', '#facc15', '#34d399', '#a78bfa'] }]
  };

  if (!wallet.coins.length) return <div className="p-6">Loading dashboard...</div>;

  return (
    <div className="p-6 space-y-6">
      {/* Portfolio Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white rounded-xl p-4 shadow">
        <div>
          <h2 className="text-xl font-bold">Total Portfolio Value</h2>
          <p className="text-2xl font-semibold">₹{totalPortfolioValue.toFixed(2)}</p>
        </div>
        <div>
          <h2 className="text-xl font-bold">% Gain/Loss Today</h2>
          <p className="text-2xl font-semibold text-green-600">+4.3%</p>
        </div>
        <div>
          <h2 className="text-xl font-bold">Breakdown</h2>
          <ul className="text-gray-700">
            <li>Crypto: ₹{totalCoinValue.toFixed(2)}</li>
            <li>Stocks: ₹0</li>
            <li>Cash: ₹{(wallet.balance || 0).toFixed(2)}</li>
          </ul>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex flex-wrap gap-4">
        <button onClick={handleAddFunds} className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700">Add Funds</button>
        <button onClick={handleWithdrawFunds} className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700">Withdraw</button>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-lg font-bold mb-4">Portfolio Over Time</h3>
          <Line data={lineChartData} />
        </div>
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="text-lg font-bold mb-4">Asset Allocation</h3>
          <Pie data={pieChartData} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

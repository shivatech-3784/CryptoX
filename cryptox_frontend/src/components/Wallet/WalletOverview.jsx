import React from 'react';

const WalletOverview = ({ balance, coins, onAddFunds, onWithdrawFunds }) => {
  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">Wallet Balance: ₹{balance.toFixed(2)}</h2>
        <div className="flex gap-4">
          <button onClick={onAddFunds} className="px-4 py-2 bg-green-600 text-white rounded-lg shadow hover:bg-green-700">Add Funds</button>
          <button onClick={onWithdrawFunds} className="px-4 py-2 bg-red-600 text-white rounded-lg shadow hover:bg-red-700">Withdraw</button>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-bold mb-2">Your Coins</h3>
        {coins.length === 0 ? <p>No coins in wallet.</p> : (
          <table className="w-full text-left border">
            <thead>
              <tr>
                <th className="border px-2 py-1">Coin</th>
                <th className="border px-2 py-1">Quantity</th>
                <th className="border px-2 py-1">Invested Value (₹)</th>
              </tr>
            </thead>
            <tbody>
              {coins.map(coin => (
                <tr key={coin.coinId}>
                  <td className="border px-2 py-1">{coin.coinName}</td>
                  <td className="border px-2 py-1">{coin.quantity}</td>
                  <td className="border px-2 py-1">{coin.totalInvested}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default WalletOverview;

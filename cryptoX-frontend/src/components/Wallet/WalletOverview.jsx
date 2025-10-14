import React from "react";

const WalletOverview = ({ balance, coins }) => {
  return (
    <div className="bg-white rounded-xl shadow p-6 space-y-6">
      <div className="text-center">
        <h2 className="text-3xl font-bold">Wallet Balance: ₹{balance.toFixed(2)}</h2>
      </div>

      <div>
        <h3 className="text-2xl font-semibold mb-4">Your Coins</h3>

        {coins.length === 0 ? (
          <p>No coins in wallet.</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {coins.map((coin) => (
              <div
                key={coin.coinId}
                className="flex flex-col bg-gray-50 rounded-lg p-4 shadow hover:shadow-lg transition"
              >
                <h4 className="font-semibold text-lg">{coin.coinName}</h4>
                <p>
                  Quantity: <span className="font-medium">{coin.quantity.toFixed(4)}</span>
                </p>
                <p>
                  Invested: ₹<span className="font-medium">{coin.totalInvested}</span>
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default WalletOverview;

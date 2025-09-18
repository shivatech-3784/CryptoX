import React from 'react';
import WalletOverview from '../components/Wallet/WalletOverview';
import { useWallet } from '../hooks/useWallet';

const Wallet = () => {
  const { wallet, handleAddFunds, handleWithdrawFunds } = useWallet();

  if (!wallet) return <div>Loading...</div>;

  return (
    <div className="p-6">
      <WalletOverview
        balance={wallet.balance}
        coins={wallet.coins}
        onAddFunds={handleAddFunds}
        onWithdrawFunds={handleWithdrawFunds}
      />
    </div>
  );
};

export default Wallet;

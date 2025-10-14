// src/hooks/useWallet.js
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getPortfolio } from "../services/walletService.js";
import { getUserTransactions } from "../services/TransactionServices.js";

export const useWallet = () => {
  const [wallet, setWallet] = useState({ coins: [], balance: 0 });
  const [transactions, setTransactions] = useState([]);
  const user = useSelector((state) => state.auth);

  // Fetch wallet and recent transactions
const fetchWallet = async () => {
  if (!user) return;
  try {
    const res = await getPortfolio();
    const walletData = res.data.data;

    setWallet({
      coins: walletData.coins || [],
      balance: walletData.balance || 0, // if balance exists, otherwise 0
    });

    const txnRes = await getUserTransactions();
    setTransactions(txnRes.data.data?.slice(0, 5) || []);
  } catch (err) {
    console.error("Wallet fetch error:", err);
  }
};

  useEffect(() => {
    fetchWallet();
  }, [user]);

  return {
    wallet,
    transactions,
    fetchWallet,
  };
};

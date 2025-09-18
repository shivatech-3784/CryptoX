// src/hooks/useWallet.js
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { getPortfolio, addFunds } from "../services/walletService.js";
import { createCheckoutSession } from "../services/paymentService.js";
import { getUserTransactions } from "../services/TransactionServices.js";
import axios from "axios";

export const useWallet = () => {
  const [wallet, setWallet] = useState({ coins: [], balance: 0 });
  const [transactions, setTransactions] = useState([]);
  const user = useSelector((state) => state.auth);

  // Fetch wallet and recent transactions
  const fetchWallet = async () => {
    if (!user) return;
    try {
      const data = await getPortfolio();
      setWallet({
        coins: data.coins || [],
        balance: data.balance || 0,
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

  // Add funds using Stripe checkout
  const handleAddFunds = async () => {
    const amount = prompt("Enter amount to add in INR:");
    if (!amount || isNaN(amount) || amount <= 0) return;

    try {
      const { url } = await createCheckoutSession(Number(amount));
      window.location.href = url;
    } catch (err) {
      console.error("Error creating checkout session:", err);
    }
  };

  // Withdraw funds
  const handleWithdrawFunds = async () => {
    const amount = prompt(`Enter amount to withdraw (max ₹${wallet.balance}):`);
    if (!amount || isNaN(amount) || amount <= 0 || amount > wallet.balance) return;

    try {
      const res = await axios.post("/cryptoX/api/v1/payments/withdraw", { amount: Number(amount) }, { withCredentials: true });
      alert(res.data.message || "Withdrawal requested");
      fetchWallet(); // refresh wallet after withdrawal
    } catch (err) {
      console.error("Error initiating withdrawal:", err);
    }
  };

  return {
    wallet,
    transactions,
    fetchWallet,
    handleAddFunds,
    handleWithdrawFunds,
  };
};

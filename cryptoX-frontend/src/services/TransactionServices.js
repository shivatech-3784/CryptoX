// src/services/transactionService.js
import api from "../api";

// For buying/selling coins
export const buyOrSellCoins = async (type, coinId, coinName, amount) => {
  return api.post("/transactions/transaction", {
    type,
    coinId,
    coinName,
    amount,
  });
};

// For fetching user transaction history
export const getUserTransactions = async () => {
  return api.get("/transactions/userTransaction");
};

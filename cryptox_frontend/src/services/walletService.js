// src/services/walletService.js
import api from "../api";


export const getPortfolio = async () => {
  const res = await api.get("/wallet/portfolio");
  // res.data.data now has { coins, balance }
  return res;
};

export const addFunds = (amount) => 
  api.post("/wallet/add-funds", { amount });
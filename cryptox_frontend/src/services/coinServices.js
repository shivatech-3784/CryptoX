// src/services/coinService.js
import api from "../api";

// Get all coins
export const getAllCoins = () => api.get("/coins/Allcoins");

export const getCoinDetailsBySlug = (coinName) =>
  api.get(`/coins/coin/${coinName}`);

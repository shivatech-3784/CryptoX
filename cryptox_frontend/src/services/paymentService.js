import axios from 'axios';

export const createCheckoutSession = async (amount) => {
  const res = await axios.post('/payments/create-checkout-session', { amount });
  return res.data;
};

export const updateWalletBalance = async (amount) => {
  const res = await axios.post('/payments/update-wallet', { amount });
  return res.data;
};

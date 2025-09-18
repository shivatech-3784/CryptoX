import Stripe from 'stripe';
import {asyncHandler} from '../utils/asyncHandler.js';
import {Wallet} from '../models/wallet.model.js';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  if (!amount || isNaN(amount) || amount <= 0) {
    return res.status(400).json({ message: 'Invalid amount' });
  }

  const session = await stripe.checkout.sessions.create({
    payment_method_types: ['card', 'upi', 'netbanking'], // multiple options
    line_items: [
      {
        price_data: {
          currency: 'inr',
          product_data: { name: 'Add Funds to Wallet' },
          unit_amount: Math.round(amount * 100), // in paise
        },
        quantity: 1,
      }
    ],
    mode: 'payment',
    success_url: `${process.env.CLIENT_URL}/payment-success?amount=${amount}`,
    cancel_url: `${process.env.CLIENT_URL}/dashboard`,
  });

  res.json({ url: session.url });
});

export const updateWalletBalance = asyncHandler(async (req, res) => {
  const { amount } = req.body;

  if (!amount || isNaN(amount) || amount <= 0) {
    return res.status(400).json({ message: 'Invalid amount' });
  }

  const wallet = await Wallet.findOne({ userId: req.user._id });
  if (!wallet) {
    return res.status(404).json({ message: 'Wallet not found' });
  }

  wallet.balance += amount;
  await wallet.save();

  res.json({ message: 'Wallet updated', balance: wallet.balance });
});

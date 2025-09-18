import Stripe from "stripe";
import { Wallet } from "../models/wallet.model.js";
import {asyncHandler} from "../utils/asyncHandler.js";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

// Create a Stripe Payment Intent
export const addFunds = asyncHandler(async (req, res) => {
  const { amount } = req.body; // amount in INR
  
  if (!amount || amount <= 0) {
    return res.status(400).json({ message: "Invalid amount" });
  }

  const paymentIntent = await stripe.paymentIntents.create({
    amount: amount * 100, // Stripe expects paise
    currency: "inr",
    metadata: { userId: req.user._id.toString() }
  });

  res.json({ clientSecret: paymentIntent.client_secret });
});

import mongoose from "mongoose";

const transactionSchema = new mongoose.Schema(
  {
    coinId: {
      type: String,
      required: true,
    },
    coinName: {
      type: String,
      required: true,
    },
    symbol: {
      type: String,
      required: true,
    },
    coinImage: {
      type: String,
      required: true,
    },
    quantity: {
      type: Number,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    totalAmount: {
      type: Number,
      required: true,
    },
    type: {
      type: String,
      enum: ["buy", "sell"],
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    }
  },
  { timestamps: true }
);

export const Transaction = mongoose.model("Transaction", transactionSchema);

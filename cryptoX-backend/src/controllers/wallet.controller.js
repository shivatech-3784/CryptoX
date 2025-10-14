import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { Wallet } from "../models/wallet.model.js";

export const getUserWallet = asyncHandler(async (req, res) => {
  const wallet = await Wallet.findOne({ userId: req.user._id });

  if (!wallet) {
    throw new ApiError(404, "Wallet not found");
  }

  // Filter out coins with negligible quantity
  wallet.coins = wallet.coins.filter((coin) => coin.quantity >= 1e-6);

  // If no coins exist after filtering
  if (wallet.coins.length === 0) {
    return res.status(200).json(
      new ApiResponse(
        200,
        { coins: [] },
        "Wallet is empty"
      )
    );
  }

  await wallet.save(); // Save the filtered result

  return res.status(200).json(
    new ApiResponse(
      200,
      { coins: wallet.coins },
      "Wallet data fetched"
    )
  );
});

import axios from "axios";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { ApiError } from "../utils/ApiError.js";

const getAllCoins = asyncHandler(async (req, res) => {
  try {
    console.log("Fetching coins from CoinGecko...");
    const response = await axios.get(`https://api.coingecko.com/api/v3/coins/markets`, {
      params: {
        vs_currency: "inr",
        order: "market_cap_desc",
        per_page: 100,
        page: 1,
      },
    });

    console.log("CoinGecko response received:", response.data.length, "coins");

    const formattedCoins = response.data.map((coin) => ({
      coinId: coin.id,
      name: coin.name,
      symbol: coin.symbol,
      image: coin.image,
      currentPrice: coin.current_price,
    }));

    return res
      .status(200)
      .json(new ApiResponse(200, formattedCoins, "Coins fetched successfully"));
  } catch (error) {
    console.error("Coin fetch failed:", error?.response?.data || error.message);
    throw new ApiError(500, "Failed to fetch coins from external API");
  }
});



const getCoinDetails = asyncHandler(async (req, res) => {
  const { id } = req.params;

  try {
    const response = await axios.get(
      `https://api.coingecko.com/api/v3/coins/${id}?localization=false&tickers=false&market_data=true`
    );

    return res
      .status(200)
      .json(new ApiResponse(200, response.data, "Coin detail fetched"));
  } catch (error) {
    console.error("Coin fetch failed:", error.message);
    throw new ApiError(404, "Coin not found");
  }
});


export {getAllCoins,
        getCoinDetails}

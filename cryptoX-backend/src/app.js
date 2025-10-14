import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json({ limit: "30mb" }));
app.use(express.urlencoded({ extended: true, limit: "30mb" }));
app.use(express.static("public"));
app.use(cookieParser());

// Routes
import userRouter from "./routes/user.routes.js";
import coinRouter from "./routes/coin.routes.js";
import walletRouter from "./routes/wallet.routes.js";
import transactionRouter from "./routes/transaction.routes.js";


app.use("/cryptoX/api/v1/users", userRouter);
app.use("/cryptoX/api/v1/coins", coinRouter);
app.use("/cryptoX/api/v1/wallet", walletRouter);
app.use("/cryptoX/api/v1/transactions", transactionRouter);



export { app };

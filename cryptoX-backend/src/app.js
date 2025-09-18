import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import stripeRoutes from "./routes/stripe.routes.js";

const app = express();

// Stripe webhook raw body bypass
app.use((req, res, next) => {
  if (req.originalUrl === "/cryptoX/api/v1/wallet/stripe-webhook") {
    next(); // No JSON parsing
  } else {
    express.json({ limit: "30mb" })(req, res, next);
  }
});

app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.urlencoded({ extended: true, limit: "30mb" }));
app.use(express.static("public"));
app.use(cookieParser());

// Routes
import userRouter from "./routes/user.routes.js";
import coinRouter from "./routes/coin.routes.js";
import walletRouter from "./routes/wallet.routes.js";
import transactionRouter from "./routes/transaction.routes.js";
import paymentRouter from "./routes/payment.routes.js";

app.use("/cryptoX/api/v1/users", userRouter);
app.use("/cryptoX/api/v1/coins", coinRouter);
app.use("/cryptoX/api/v1/wallet", walletRouter);
app.use("/cryptoX/api/v1/transactions", transactionRouter);
app.use("/cryptoX/api/v1/payments",paymentRouter);

// Stripe routes
app.use("/cryptoX/api/v1/wallet/stripe-webhook", stripeRoutes);


export { app };

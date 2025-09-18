import { Router } from "express";

import { getUserWallet } from "../controllers/wallet.controller.js";
import {addFunds} from "../controllers/addFund.controller.js";

import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/portfolio").get(verifyJWT,getUserWallet);

router.route("/add-funds").post(verifyJWT,addFunds);

export default router;
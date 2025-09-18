import { Router } from "express";

import { verifyJWT } from "../middlewares/auth.middleware.js";

import { createCheckoutSession, updateWalletBalance } from '../controllers/payment.controller.js';

const router = Router();

router.route('/create-checkout-session').post(verifyJWT,createCheckoutSession);
router.route('/update-wallet').post(verifyJWT,updateWalletBalance);

export default router;

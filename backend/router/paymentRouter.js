import express from "express";
import {
  paymentProcess,
  verifyPayment,
} from "../controller/paymentController.js";
import { verifyUser } from "../helper/userAuth.js";

const router = express.Router();

router.post("/payment/process", verifyUser, paymentProcess);
router.post("/payment/verify", verifyUser, verifyPayment);

export default router;
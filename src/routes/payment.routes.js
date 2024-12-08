import express from "express";
import { errorHandler } from "../handlers/error.handlers.js";
import PaymentController from "../controllers/payment.controllers.js";
const paymentRoute = express.Router();
paymentRoute.post(
    "/create-payment-intent",
    errorHandler(PaymentController.createPaymentIntnet)
);

export default paymentRoute

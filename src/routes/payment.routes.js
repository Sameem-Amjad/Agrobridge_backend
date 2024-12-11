import express from "express";
import { errorHandler } from "../handlers/error.handlers.js";
import PaymentController from "../controllers/payment.controllers.js";
import { sendEmail } from "../services/email.service.js";
const paymentRoute = express.Router();
paymentRoute.post(
    "/create-payment-intent",
    errorHandler(PaymentController.createPaymentIntnet)
);
paymentRoute.post(
    "/createConnectedAccount",
    errorHandler(PaymentController.createConnectedAccount)
);

paymentRoute.post(
    "/attachBankAccount",
    errorHandler(PaymentController.attachBankAccount)
);
paymentRoute.post('/send-email', async (req, res) => {
    const { toEmail, toName, fromName, message } = req.body;

    if (!toEmail || !toName || !fromName || !message) {
        return res.status(400).send('Missing required fields.');
    }

    try {
        // Send email
        await sendEmail(toEmail, toName, fromName, message);
        res.status(200).send('Email sent successfully!');
    } catch (error) {
        console.error('Error sending email:', error);
        res.status(500).send('Error sending email.');
    }
});

export default paymentRoute

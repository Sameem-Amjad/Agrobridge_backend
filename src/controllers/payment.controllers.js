import createHttpError from "http-errors";
import { dataResponse } from "../utils/responses.js";
import paymentservices from "../services/payment.service.js";

const PaymentController = {
    async createPaymentIntnet(req, res, next) {
        // console.log(req)
        const { amount, currency } = req.body;
        // console.log(amount)
        let resBody = await paymentservices.createPaymentIntnet(amount, currency);
        return res.status(201).send(dataResponse("Breed has been added.", resBody));
    },
}

export default PaymentController;

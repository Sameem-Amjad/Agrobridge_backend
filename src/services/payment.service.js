import createHttpError from "http-errors";
import Stripe from 'stripe';

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

const paymentservices = {
    async createPaymentIntnet(amount, currency) {
        const customer = await stripe.customers.create();
        const ephemeralKey = await stripe.ephemeralKeys.create(
            { customer: customer.id },
            { apiVersion: '2024-11-20.acacia' }
        );
        const paymentIntent = await stripe.paymentIntents.create({
            amount, // Amount in smallest currency unit (e.g., cents for USD)
            currency,
            customer: customer.id,
            automatic_payment_methods: {
                enabled: true,
            },
            // payment_method_types: ['card'],
        });

        return {
            clientSecret: paymentIntent.client_secret, ephemeralKey: ephemeralKey.secret,
            customer: customer.id,
        };
    },
}
export default paymentservices;
import express from "express";
import {
    assignHTTPError,
    errorResponder,
    invalidPathHandler,
} from "../middlewares/error.middlewares.js";
import paymentRoute from "./payment.routes.js";

const router = express.Router();

router.use("/payment", paymentRoute);
// router.use("/send", paymentRoute);
router.use(assignHTTPError);
router.use(errorResponder);
router.use(invalidPathHandler);

export default router;

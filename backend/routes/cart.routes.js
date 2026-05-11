import express from "express";

import {
    getCart,
    addToCart,
    updateCart,
    removeCartItem,
} from "../controllers/cart.controller.js";

import {
    verifyToken,
} from "../middleware/auth.middleware.js";

const router =
    express.Router();

router.get(
    "/",
    verifyToken,
    getCart
);

router.post(
    "/",
    verifyToken,
    addToCart
);

router.put(
    "/:id",
    verifyToken,
    updateCart
);

router.delete(
    "/:id",
    verifyToken,
    removeCartItem
);

export default router;
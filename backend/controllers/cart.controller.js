import Cart from "../models/cart.model.js";

export const getCart =
    async (req, res) => {
        const cart =
            await Cart.find({
                user: req.user.id,
            }).populate(
                "product"
            );

        res.json(cart);
    };

export const addToCart =
    async (req, res) => {
        const { productId } =
            req.body;

        const existing =
            await Cart.findOne({
                user: req.user.id,
                product: productId,
            });

        if (existing) {
            existing.quantity += 1;
            await existing.save();
            return res.json(
                existing
            );
        }

        const cart =
            await Cart.create({
                user: req.user.id,
                product:
                    productId,
            });

        res.json(cart);
    };

export const updateCart =
    async (req, res) => {
        const {
            quantity,
        } = req.body;

        const updated =
            await Cart.findByIdAndUpdate(
                req.params.id,
                {
                    quantity,
                },
                {
                    new: true,
                }
            );

        res.json(updated);
    };

export const removeCartItem =
    async (req, res) => {
        await Cart.findByIdAndDelete(
            req.params.id
        );

        res.json({
            message:
                "Removed",
        });
    };
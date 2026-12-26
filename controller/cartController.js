import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import mongoose from "mongoose";

// GET /cart
export const getCart = async (req, res) => {
    try {
        let cart = await Cart.findOne({
            user: req.user.id
        }).populate("items.product");

        if (!cart) {
            cart = {
                items: []
            };
        }

        res.json({
            message: "Cart fetched successfully",
            data: cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Cart olishda xato",
            error: error.message
        });
    }
};


// POST /cart/items
export const addToCart = async (req, res) => {
    try {
        const { productId, quantity = 1 } = req.body;

        if (!mongoose.isValidObjectId(productId)) {
            return res.status(400).json({
                message: "Product ID noto'g'ri"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity kamida 1 bo'lishi kerak"
            });
        }

        const product = await Product.findOne({
            _id: productId,
            isActive: true
        });

        if (!product) {
            return res.status(404).json({
                message: "Product topilmadi"
            });
        }

        if (product.count < quantity) {
            return res.status(400).json({
                message: "Omborda yetarli mahsulot yo'q"
            });
        }

        let cart = await Cart.findOne({
            user: req.user.id
        });

        if (!cart) {
            cart = new Cart({
                user: req.user.id,
                items: []
            });
        }

        const existingItem = cart.items.find(
            item => item.product.toString() === productId
        );

        if (existingItem) {
            if (existingItem.quantity + quantity > product.count) {
                return res.status(400).json({
                    message: "Omborda yetarli mahsulot yo'q"
                });
            }

            existingItem.quantity += quantity;

        } else {
            cart.items.push({
                product: productId,
                quantity
            });
        }

        await cart.save();

        await cart.populate("items.product");

        res.json({
            message: "Product cartga qo'shildi",
            data: cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Cartga qo'shishda xato",
            error: error.message
        });
    }
};


// PATCH /cart/items/:productId
export const updateCartItem = async (req, res) => {
    try {
        const { productId } = req.params;
        const { quantity } = req.body;

        if (!mongoose.isValidObjectId(productId)) {
            return res.status(400).json({
                message: "Product ID noto'g'ri"
            });
        }

        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                message: "Quantity noto'g'ri"
            });
        }

        const product = await Product.findOne({
            _id: productId,
            isActive: true
        });

        if (!product || quantity > product.count) {
            return res.status(400).json({
                message: "Omborda yetarli mahsulot yo'q"
            });
        }

        const cart = await Cart.findOne({
            user: req.user.id
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart topilmadi"
            });
        }

        const item = cart.items.find(
            item => item.product.toString() === productId
        );

        if (!item) {
            return res.status(404).json({
                message: "Cart item topilmadi"
            });
        }

        item.quantity = quantity;

        await cart.save();
        await cart.populate("items.product");

        res.json({
            message: "Quantity updated",
            data: cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Cart update xatosi",
            error: error.message
        });
    }
};


// DELETE /cart/items/:productId
export const removeCartItem = async (req, res) => {
    try {
        const cart = await Cart.findOne({
            user: req.user.id
        });

        if (!cart) {
            return res.status(404).json({
                message: "Cart topilmadi"
            });
        }

        cart.items = cart.items.filter(
            item => item.product.toString() !== req.params.productId
        );

        await cart.save();

        await cart.populate("items.product");

        res.json({
            message: "Product cartdan o'chirildi",
            data: cart
        });

    } catch (error) {
        res.status(500).json({
            message: "Cart delete xatosi",
            error: error.message
        });
    }
};


// DELETE /cart
export const clearCart = async (req, res) => {
    try {
        await Cart.findOneAndUpdate(
            { user: req.user.id },
            { $set: { items: [] } }
        );

        res.json({
            message: "Cart tozalandi"
        });

    } catch (error) {
        res.status(500).json({
            message: "Cart clear xatosi",
            error: error.message
        });
    }
};
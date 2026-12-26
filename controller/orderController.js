import mongoose from "mongoose";
import Cart from "../models/Cart.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";


// POST /orders
export const createOrder = async (req, res) => {
    const session = await mongoose.startSession();

    try {
        const { shippingAddress, phone } = req.body;

        if (!shippingAddress?.trim() || !phone?.trim()) {
            return res.status(400).json({
                message: "Manzil va telefon raqam kiriting"
            });
        }

        let createdOrder;

        await session.withTransaction(async () => {

            const cart = await Cart.findOne({
                user: req.user.id
            }).populate("items.product").session(session);

            if (!cart || cart.items.length === 0) {
                throw new Error("Cart bo'sh");
            }

            const orderItems = [];
            let totalPrice = 0;

            for (const item of cart.items) {
                const product = item.product;

                if (!product || !product.isActive) {
                    throw new Error("Mahsulot mavjud emas");
                }

                const result = await Product.updateOne(
                    {
                        _id: product._id,
                        count: { $gte: item.quantity },
                        isActive: true
                    },
                    {
                        $inc: {
                            count: -item.quantity
                        }
                    },
                    { session }
                );

                if (result.modifiedCount !== 1) {
                    throw new Error(
                        `${product.name}: Omborda yetarli mahsulot yo'q`
                    );
                }

                orderItems.push({
                    product: product._id,
                    name: product.name,
                    price: product.price,
                    product_img: product.product_img,
                    quantity: item.quantity
                });

                totalPrice += product.price * item.quantity;
            }

            const orders = await Order.create([{
                user: req.user.id,
                items: orderItems,
                totalPrice,
                shippingAddress: shippingAddress.trim(),
                phone: phone.trim(),
                paymentMethod: "cash"
            }], { session });

            createdOrder = orders[0];

            cart.items = [];

            await cart.save({ session });
        });

        res.status(201).json({
            message: "Buyurtma muvaffaqiyatli yaratildi",
            data: createdOrder
        });

    } catch (error) {
        res.status(400).json({
            message: error.message || "Order yaratishda xato"
        });

    } finally {
        await session.endSession();
    }
};


// GET /orders/my-orders
export const getMyOrders = async (req, res) => {
    try {
        const orders = await Order.find({
            user: req.user.id
        }).sort({ createdAt: -1 });

        res.json({
            message: "My orders",
            data: orders
        });

    } catch (error) {
        res.status(500).json({
            message: "Orders olishda xato",
            error: error.message
        });
    }
};


// GET /orders/:id
export const getOrderById = async (req, res) => {
    try {
        if (!mongoose.isValidObjectId(req.params.id)) {
            return res.status(400).json({
                message: "Order ID noto'g'ri"
            });
        }

        const order = await Order.findOne({
            _id: req.params.id,
            user: req.user.id
        });

        if (!order) {
            return res.status(404).json({
                message: "Order topilmadi"
            });
        }

        res.json({
            data: order
        });

    } catch (error) {
        res.status(500).json({
            message: "Order olishda xato"
        });
    }
};
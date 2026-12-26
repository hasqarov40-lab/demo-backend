import mongoose from "mongoose";

const orderSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    items: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: "Product",
                required: true
            },

            name: {
                type: String,
                required: true
            },

            price: {
                type: Number,
                required: true
            },

            product_img: {
                type: String,
                default: ""
            },

            quantity: {
                type: Number,
                required: true,
                min: 1
            }
        }
    ],

    totalPrice: {
        type: Number,
        required: true,
        min: 0
    },

    shippingAddress: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    status: {
        type: String,
        enum: [
            "pending",
            "confirmed",
            "shipped",
            "delivered",
            "cancelled"
        ],
        default: "pending"
    },

    paymentMethod: {
        type: String,
        enum: ["cash"],
        default: "cash"
    }
}, {
    timestamps: true
});

const Order = mongoose.model("Order", orderSchema);

export default Order;

import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors";
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from "url";

import userRouter from "./routes/users.js";
import productRouter from "./routes/productsRoute.js";
import studentRouter from "./routes/studentRoute.js";
import authRouter from "./routes/authRoute.js";
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// CORS sozlamalari
const allowedOrigins = [
    "http://localhost:5173",
    process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
    origin: allowedOrigins,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

// Middleware
app.use(helmet());
app.use(express.json());

// Upload papkasi
app.use(
    "/uploads",
    express.static(path.join(__dirname, "uploads"))
);

// API routes
app.use("/products", productRouter);
app.use("/users", studentRouter);
app.use("/auth", authRouter);
app.use("/cart", cartRouter);
app.use("/orders", orderRouter);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route topilmadi"
    });
});

// Serverni ishga tushirish
async function startServer() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error("MONGO_URI topilmadi");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB muvaffaqiyatli ulandi");

        const PORT = process.env.PORT || 3005;

        app.listen(PORT, () => {
            console.log(`Server ${PORT}-portda ishga tushdi`);
        });

    } catch (error) {
        console.error("Server xatosi:", error.message);
        process.exit(1);
    }
}

startServer();

import http from "http"
import config from "./config.js";
import express from "express"
import fs from "fs"
import userRouter from "./routes/users.js"
import productRouter from "./routes/productsRoute.js"
import studentRouter from "./routes/studentRoute.js"
import authRouter from "./routes/authRoute.js"
import cartRouter from "./routes/cartRoute.js";
import orderRouter from "./routes/orderRoute.js";
import dotenv from "dotenv";
import mongoose from "mongoose";
import cors from "cors"
import helmet from "helmet";
import path from "path";
import { fileURLToPath } from 'url';


const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config()

const corsOptions = {
    origin: "http://localhost:5173",
    methods:["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ['Content-Type', 'Authorization']
}

const app = express()
app.use(express.json())
app.use("/uploads", express.static(path.join(__dirname, "uploads")))

app.use(cors(corsOptions))
app.use(helmet())

app.use("/products", productRouter)
app.use("/users", studentRouter)
app.use("/auth", authRouter)
app.use("/cart", cartRouter);
app.use("/orders", orderRouter);




async function startServer() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error(".env faylida MONGO_URI topilmadi");
        }

        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB muvaffaqiyatli ulandi");

        const port = process.env.PORT
        app.listen(3005, () => {
            console.log(`Server ${port}-portda ishga tushdi`);
        });
    } catch (error) {
        console.error("MongoDB ulanish xatosi:", error.message);
        process.exit(1);
    }
}
startServer();

import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import Product from "../models/Product.js";
import {
    createProduct,
    getAllProducts,
    getlookProducts,
    getProduct
} from "../controller/productController.js";
import uploadImg from "../middleware/upload.js";

const router = express.Router();

// Barcha mahsulotlarni olish
router.get("/", getAllProducts);

// Sotuvchi bo'yicha mahsulotlarni olish
router.get("/match/seller", getlookProducts);

// Bitta mahsulotni ID orqali olish
router.get("/:id", getProduct);

// Yangi mahsulot yaratish
router.post(
    "/create",
    authMiddleware,
    uploadImg.single("product_img"),
    createProduct
);

export default router;

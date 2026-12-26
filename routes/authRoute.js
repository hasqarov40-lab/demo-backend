import express from "express"
const router = express.Router()
import User from "../models/User.js"
import { ObjectId } from "mongodb";
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"
import { authMiddleware } from "../middleware/authMiddleware.js";

router.get("/me", authMiddleware, async (req, res) => {
 try {
 const user = await User.findById(req.user.id)
 .select("name email role mb_image address createdAt");
 if (!user) return res.status(404).json({ message: "User topilmadi" });
 res.json({ user });
 } catch (err) {
 res.status(500).json({ message: "Server xatosi" });
 }
});


router.post("/login", async (req, res) => {
 try {
    const { email, password } = req.body;
    if (!email || !password) {
    return res.status(400).json({ message: "Email va parol kiriting!!!" });
    }
    const user = await User.findOne({
    email: String(email).trim().toLowerCase()
    }).select("+password");


    if (!user) {
    return res.status(401).json({ message: "No member with that email!" });
    }

    let checkPassword = await bcrypt.compare(password, user.password)
    
    if(!checkPassword) {
        return res.status(401).json({ message: "The password is incorrect!" });
    }
   

    const token = jwt.sign(
    { sub: user._id.toString(), role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: process.env.JWT_EXPIRES_IN || "1h" }
    );

    res.json({
    message: "Login muvaffaqiyatli",
    token,
    user: { id: user._id, name: user.name, email: user.email, role: user.role }
    });
 } catch (err) {
 res.status(500).json({ message: "Server xatosi!!!" });
 }
});

export default router;

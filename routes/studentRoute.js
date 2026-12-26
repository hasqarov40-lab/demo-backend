import express from "express";
import {
    getAllUsers,
    getUser,
    createUser,
    updateUser,
    deleteUser,
    updateUserRole
} from "../controller/userController.js";

import {
    authMiddleware,
    adminOnly
} from "../middleware/authMiddleware.js";

import uploadImg from "../middleware/upload.js";

const router = express.Router();

// Public
router.post("/", createUser);

// Admin only
router.get("/", authMiddleware, adminOnly, getAllUsers);

router.patch(
    "/role/:id",
    authMiddleware,
    adminOnly,
    updateUserRole
);

router.delete(
    "/:id",
    authMiddleware,
    adminOnly,
    deleteUser
);

// Other routes
router.get("/:id", getUser);

router.put(
    "/update/:id",
    authMiddleware,
    uploadImg.single("rasm"),
    updateUser
);

export default router;
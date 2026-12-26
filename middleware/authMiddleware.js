import jwt from "jsonwebtoken"

export function authMiddleware(req, res, next) {
        const header = req.headers.authorization;
        if (!header || !header.startsWith("Bearer ")) {
        return res.status(401).json({ message: "Bearer token yuboring" });
        }

    try {
        const token = header.split(" ")[1];
        const payload = jwt.verify(token, process.env.JWT_SECRET);
        req.user = { id: payload.sub, role: payload.role };
        next();

    } catch (err) {
        return res.status(401).json({ message: "Token yaroqsiz yoki muddati tugagan" });
    }
}

export function adminOnly(req, res, next) {
 if (req.user?.role !== "admin") {
 return res.status(403).json({ message: "Admin ruxsati kerak!!!" });
 }
 next();
}

export function sellerOnly(req, res, next) {
    if (!["seller", "admin"].includes(req.user?.role)) {
        return res.status(403).json({
            message: "Faqat seller mahsulot qo'sha oladi!"
        });
    }

    next();
}
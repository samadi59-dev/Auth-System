
import express from "express";
import { login, register } from "../controllers/auth.js";
import { protect } from "../middlewares/auth.js";
import { authorize } from "../middlewares/authro.js";

const router = express.Router();

// Register route
router.post("/register", register);
// Login route
router.post("/login", login);

router.get("/profile", protect, (req, res) => {
    res.json(req.user);
});

router.get("/admin", protect,authorize("admin"), (req, res) => {
    res.json({ message: "Welcome, admin!" });
});


export default router;

const { protect, authorize } = require("../middleware/authMiddleware");
const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const User = require("../models/User");

const router = express.Router();


// ========================================
// REGISTER
// POST /api/auth/register
// ========================================

router.post("/register", async (req, res) => {
    try {
        const {
            name,
            mobile,
            email,
            password,
            role
        } = req.body;

        // Check required fields
        if (!name || !mobile || !password || !role) {
            return res.status(400).json({
                success: false,
                message: "Name, mobile, password and role are required."
            });
        }

        // Allowed roles
        const allowedRoles = [
            "FARMER",
            "BUYER",
            "GOVT_OFFICER"
        ];

        // Validate role
        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message: "Invalid role. Allowed roles are FARMER, BUYER and GOVT_OFFICER."
            });
        }

        // Check if mobile already exists
        const existingUser = await User.findOne({
            mobile
        });

        if (existingUser) {
            return res.status(409).json({
                success: false,
                message: "Mobile number is already registered."
            });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(
            password,
            12
        );

        // Create user
        const user = await User.create({
            name,
            mobile,
            email,
            password: hashedPassword,
            role
        });

        return res.status(201).json({
            success: true,
            message: "Registration successful.",
            user: {
                id: user._id,
                name: user.name,
                mobile: user.mobile,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Registration error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error."
        });
    }
});


// ========================================
// LOGIN
// POST /api/auth/login
// ========================================

router.post("/login", async (req, res) => {
    try {
        const {
            mobile,
            password
        } = req.body;

        // Check fields
        if (!mobile || !password) {
            return res.status(400).json({
                success: false,
                message: "Mobile number and password are required."
            });
        }

        // Find user
        const user = await User.findOne({
            mobile
        });

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "Invalid mobile number or password."
            });
        }

        // Compare password
        const passwordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!passwordCorrect) {
            return res.status(401).json({
                success: false,
                message: "Invalid mobile number or password."
            });
        }

        // Create JWT
        const token = jwt.sign(
            {
                userId: user._id,
                role: user.role
            },
            process.env.JWT_SECRET,
            {
                expiresIn: "7d"
            }
        );

        return res.status(200).json({
            success: true,
            message: "Login successful.",
            token,
            user: {
                id: user._id,
                name: user.name,
                mobile: user.mobile,
                email: user.email,
                role: user.role
            }
        });

    } catch (error) {
        console.error("Login error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error."
        });
    }
});


// ========================================
// PROTECTED FARMER TEST
// GET /api/auth/farmer
// ========================================

router.get(
    "/farmer",
    protect,
    authorize("FARMER"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome to the Farmer Portal!",
            user: req.user
        });
    }
);


// ========================================
// PROTECTED BUYER TEST
// GET /api/auth/buyer
// ========================================

router.get(
    "/buyer",
    protect,
    authorize("BUYER"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome to the Buyer / Mandi Officer Dashboard!",
            user: req.user
        });
    }
);


// ========================================
// PROTECTED GOVERNMENT OFFICER TEST
// GET /api/auth/govt
// ========================================

router.get(
    "/govt",
    protect,
    authorize("GOVT_OFFICER"),
    (req, res) => {
        res.json({
            success: true,
            message: "Welcome to the Government Officer Dashboard!",
            user: req.user
        });
    }
);


module.exports = router;
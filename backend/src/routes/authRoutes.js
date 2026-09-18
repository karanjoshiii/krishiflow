const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const { pool } = require("../config/db");
const { protect, authorize } = require("../middleware/authMiddleware");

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

        // Check existing mobile
        const existingUser = await pool.query(
            "SELECT id FROM users WHERE mobile = $1",
            [mobile]
        );

        if (existingUser.rows.length > 0) {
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

        // Insert user
        const result = await pool.query(
            `
            INSERT INTO users
            (name, mobile, email, password, role)
            VALUES ($1, $2, $3, $4, $5)
            RETURNING id, name, mobile, email, role, created_at
            `,
            [
                name,
                mobile,
                email || null,
                hashedPassword,
                role
            ]
        );

        const user = result.rows[0];

        return res.status(201).json({
            success: true,
            message: "Registration successful.",
            user: {
                id: user.id,
                name: user.name,
                mobile: user.mobile,
                email: user.email,
                role: user.role,
                created_at: user.created_at
            }
        });

    } catch (error) {
        console.error("Registration error:");
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Server error during registration."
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

        // Find user in PostgreSQL
        const result = await pool.query(
            `
            SELECT
                id,
                name,
                mobile,
                email,
                password,
                role,
                created_at
            FROM users
            WHERE mobile = $1
            `,
            [mobile]
        );

        // User not found
        if (result.rows.length === 0) {
            return res.status(401).json({
                success: false,
                message: "Invalid mobile number or password."
            });
        }

        const user = result.rows[0];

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

        // Check JWT secret
        if (!process.env.JWT_SECRET) {
            console.error("JWT_SECRET is missing.");

            return res.status(500).json({
                success: false,
                message: "JWT configuration error."
            });
        }

        // Create JWT
        const token = jwt.sign(
            {
                userId: user.id,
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
                id: user.id,
                name: user.name,
                mobile: user.mobile,
                email: user.email,
                role: user.role,
                created_at: user.created_at
            }
        });

    } catch (error) {
        console.error("Login error:");
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Server error during login."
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
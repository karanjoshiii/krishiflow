// ========================================
// 🌾 KRISHIFLOW IVR ROUTES
// ========================================

const express = require("express");
const router = express.Router();

const { pool } = require("../config/db");

// ========================================
// POST /api/ivr/guest
// Save guest name + mobile from IVR
// ========================================

router.post("/guest", async (req, res) => {
    try {
        const { name, mobile } = req.body;

        // -------------------------------
        // VALIDATION
        // -------------------------------

        if (!name || !mobile) {
            return res.status(400).json({
                success: false,
                message: "Name and mobile number are required"
            });
        }

        const cleanName = String(name).trim();
        const cleanMobile = String(mobile).trim();

        // Indian mobile number validation
        if (!/^[6-9]\d{9}$/.test(cleanMobile)) {
            return res.status(400).json({
                success: false,
                message: "Enter a valid 10-digit Indian mobile number"
            });
        }

        if (cleanName.length < 2) {
            return res.status(400).json({
                success: false,
                message: "Name must contain at least 2 characters"
            });
        }

        // -------------------------------
        // INSERT INTO DATABASE
        // -------------------------------

        const result = await pool.query(
            `
            INSERT INTO ivr_guests
                (name, mobile, source)
            VALUES
                ($1, $2, 'IVR')
            RETURNING id, name, mobile, source, created_at
            `,
            [cleanName, cleanMobile]
        );

        // -------------------------------
        // SUCCESS
        // -------------------------------

        return res.status(201).json({
            success: true,
            message: "IVR guest registered successfully",
            guest: result.rows[0]
        });

    } catch (error) {
        console.error("❌ IVR guest registration error:");
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to save IVR guest"
        });
    }
});

// ========================================
// GET /api/ivr/guests
// Temporary testing route
// ========================================

router.get("/guests", async (req, res) => {
    try {
        const result = await pool.query(
            `
            SELECT id, name, mobile, source, created_at
            FROM ivr_guests
            ORDER BY created_at DESC
            `
        );

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            guests: result.rows
        });

    } catch (error) {
        console.error("❌ Failed to fetch IVR guests:");
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch IVR guests"
        });
    }
});

module.exports = router;
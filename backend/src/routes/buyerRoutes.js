const express = require("express");
const { pool } = require("../config/db");

const router = express.Router();

/* =========================================================
   MANDI BUYER — GET ALL BOOKINGS
   GET /api/buyer/bookings
========================================================= */

router.get("/bookings", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT *
            FROM bookings
            WHERE buyer_status IN ('PENDING', 'ACCEPTED', 'DECLINED')
            ORDER BY created_at DESC
        `);

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            bookings: result.rows
        });

    } catch (error) {
        console.error("Buyer bookings error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching bookings."
        });
    }
});


/* =========================================================
   MANDI BUYER — ACCEPT BOOKING
   PATCH /api/buyer/bookings/:id/accept
========================================================= */

router.patch("/bookings/:id/accept", async (req, res) => {
    try {
        const { id } = req.params;

        const {
            buyerName,
            buyerMobile,
            buyerRole,
            stallNumber,
            gateNumber
        } = req.body;

        if (!buyerName || !buyerMobile || !buyerRole) {
            return res.status(400).json({
                success: false,
                message: "Buyer details are required."
            });
        }

        const result = await pool.query(
            `
            UPDATE bookings
            SET
                buyer_status = 'ACCEPTED',
                status = 'ACCEPTED',
                buyer_name = $1,
                buyer_mobile = $2,
                buyer_role = $3,
                stall_number = $4,
                gate_number = $5
            WHERE id = $6
            RETURNING *
            `,
            [
                buyerName,
                buyerMobile,
                buyerRole,
                stallNumber || null,
                gateNumber || null,
                id
            ]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Booking not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Mandi Buyer accepted the booking successfully.",
            booking: result.rows[0]
        });

    } catch (error) {
        console.error("Mandi Buyer accept error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while accepting booking."
        });
    }
});


/* =========================================================
   MANDI BUYER — DECLINE BOOKING
   PATCH /api/buyer/bookings/:id/decline
========================================================= */

router.patch("/bookings/:id/decline", async (req, res) => {
    try {
        const { id } = req.params;

        const result = await pool.query(
            `
            UPDATE bookings
            SET
                buyer_status = 'DECLINED',
                status = 'DECLINED'
            WHERE id = $1
            RETURNING *
            `,
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Booking not found."
            });
        }

        return res.status(200).json({
            success: true,
            message: "Mandi Buyer declined the booking successfully.",
            booking: result.rows[0]
        });

    } catch (error) {
        console.error("Mandi Buyer decline error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while declining booking."
        });
    }
});


/* =========================================================
   GOVERNMENT BUYER — GET ALL BOOKINGS
   GET /api/buyer/government/bookings

   Government is ALSO a buyer.
   Government Buyer works independently from Mandi Buyer.
========================================================= */

router.get("/government/bookings", async (req, res) => {
    try {
        const result = await pool.query(`
            SELECT *
            FROM bookings
            ORDER BY created_at DESC
        `);

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            bookings: result.rows
        });

    } catch (error) {
        console.error("Government Buyer bookings error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching government buyer bookings."
        });
    }
});


/* =========================================================
   GOVERNMENT BUYER — ACCEPT BOOKING
   PATCH /api/buyer/government/bookings/:id/accept

   IMPORTANT:
   Government Buyer is INDEPENDENT.

   It does NOT require Mandi Buyer acceptance first.
========================================================= */

router.patch(
    "/government/bookings/:id/accept",
    async (req, res) => {
        try {
            const { id } = req.params;

            const existing = await pool.query(
                `
                SELECT *
                FROM bookings
                WHERE id = $1
                `,
                [id]
            );

            if (existing.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Booking not found."
                });
            }

            const result = await pool.query(
                `
                UPDATE bookings
                SET
                    government_status = 'ACCEPTED'
                WHERE id = $1
                RETURNING *
                `,
                [id]
            );

            return res.status(200).json({
                success: true,
                message: "Government Buyer accepted the booking successfully.",
                booking: result.rows[0]
            });

        } catch (error) {
            console.error(
                "Government Buyer accept error:",
                error
            );

            return res.status(500).json({
                success: false,
                message:
                    "Server error while accepting government buyer booking."
            });
        }
    }
);


/* =========================================================
   GOVERNMENT BUYER — DECLINE BOOKING
   PATCH /api/buyer/government/bookings/:id/decline

   Government Buyer is INDEPENDENT.
   It does NOT require Mandi Buyer acceptance first.
========================================================= */

router.patch(
    "/government/bookings/:id/decline",
    async (req, res) => {
        try {
            const { id } = req.params;

            const existing = await pool.query(
                `
                SELECT *
                FROM bookings
                WHERE id = $1
                `,
                [id]
            );

            if (existing.rows.length === 0) {
                return res.status(404).json({
                    success: false,
                    message: "Booking not found."
                });
            }

            const result = await pool.query(
                `
                UPDATE bookings
                SET
                    government_status = 'DECLINED'
                WHERE id = $1
                RETURNING *
                `,
                [id]
            );

            return res.status(200).json({
                success: true,
                message: "Government Buyer declined the booking successfully.",
                booking: result.rows[0]
            });

        } catch (error) {
            console.error(
                "Government Buyer decline error:",
                error
            );

            return res.status(500).json({
                success: false,
                message:
                    "Server error while declining government buyer booking."
            });
        }
    }
);


module.exports = router;
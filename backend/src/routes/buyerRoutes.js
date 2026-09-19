const express = require("express");
const { pool } = require("../config/db");

const router = express.Router();

/* =========================================================
   BUYER — GET ALL BOOKINGS
   GET /api/buyer/bookings
========================================================= */

router.get("/bookings", async (req, res) => {
    try {
        const result = await pool.query(
            `
            SELECT *
            FROM bookings
            WHERE buyer_status IN ('PENDING', 'ACCEPTED', 'DECLINED')
            ORDER BY created_at DESC
            `
        );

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
   BUYER — ACCEPT BOOKING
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
            message: "Booking accepted successfully.",
            booking: result.rows[0]
        });

    } catch (error) {
        console.error("Accept booking error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while accepting booking."
        });
    }
});


/* =========================================================
   BUYER — DECLINE BOOKING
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
            message: "Booking declined successfully.",
            booking: result.rows[0]
        });

    } catch (error) {
        console.error("Decline booking error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while declining booking."
        });
    }
});


/* =========================================================
   GOVERNMENT — GET ALL BOOKINGS
   GET /api/buyer/government/bookings

   Government sees the SAME booking records used by Buyer.
========================================================= */

router.get("/government/bookings", async (req, res) => {
    try {
        const result = await pool.query(
            `
            SELECT *
            FROM bookings
            ORDER BY created_at DESC
            `
        );

        return res.status(200).json({
            success: true,
            count: result.rows.length,
            bookings: result.rows
        });

    } catch (error) {
        console.error("Government bookings error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while fetching government bookings."
        });
    }
});


/* =========================================================
   GOVERNMENT — ACCEPT BOOKING
   PATCH /api/buyer/government/bookings/:id/accept

   IMPORTANT:
   Government can approve ONLY after Buyer accepts.
========================================================= */

router.patch(
    "/government/bookings/:id/accept",
    async (req, res) => {
        try {
            const { id } = req.params;

            const {
                governmentName,
                governmentMobile,
                governmentRole
            } = req.body;

            if (
                !governmentName ||
                !governmentMobile ||
                !governmentRole
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Government officer details are required."
                });
            }

            // Check buyer approval first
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

            const booking = existing.rows[0];

            if (booking.buyer_status !== "ACCEPTED") {
                return res.status(400).json({
                    success: false,
                    message:
                        "Government approval is allowed only after Buyer accepts the booking."
                });
            }

            const result = await pool.query(
                `
                UPDATE bookings
                SET
                    government_status = 'ACCEPTED',
                    status = 'ACCEPTED',
                    government_name = $1
                WHERE id = $2
                RETURNING *
                `,
                [
                    governmentName,
                    id
                ]
            );

            return res.status(200).json({
                success: true,
                message: "Government booking approved successfully.",
                booking: result.rows[0]
            });

        } catch (error) {
            console.error(
                "Government accept booking error:",
                error
            );

            return res.status(500).json({
                success: false,
                message:
                    "Server error while approving government booking."
            });
        }
    }
);


/* =========================================================
   GOVERNMENT — DECLINE BOOKING
   PATCH /api/buyer/government/bookings/:id/decline
========================================================= */

router.patch(
    "/government/bookings/:id/decline",
    async (req, res) => {
        try {
            const { id } = req.params;

            // Check booking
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

            // Government should only review
            // bookings accepted by Buyer.
            if (existing.rows[0].buyer_status !== "ACCEPTED") {
                return res.status(400).json({
                    success: false,
                    message:
                        "Government can review a booking only after Buyer accepts it."
                });
            }

            const result = await pool.query(
                `
                UPDATE bookings
                SET
                    government_status = 'DECLINED',
                    status = 'DECLINED'
                WHERE id = $1
                RETURNING *
                `,
                [id]
            );

            return res.status(200).json({
                success: true,
                message: "Government booking declined successfully.",
                booking: result.rows[0]
            });

        } catch (error) {
            console.error(
                "Government decline booking error:",
                error
            );

            return res.status(500).json({
                success: false,
                message:
                    "Server error while declining government booking."
            });
        }
    }
);


module.exports = router;
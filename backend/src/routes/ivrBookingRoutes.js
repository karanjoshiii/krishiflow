const express = require("express");
const { pool } = require("../config/db");

const router = express.Router();

// ========================================
// CREATE IVR BOOKING
// POST /api/ivr/booking
// ========================================

router.post("/booking", async (req, res) => {
    try {
        const {
            guestId,
            farmerName,
            mobile,
            farmerId,
            crop,
            quantity,
            unit,
            mandi,
            center,
            city,
            state,
            bookingDate,
            slot,
            slotId,
            token,
            confirmationCode,
            source,
            buyerStatus,
            governmentStatus,
            mandiPrice,
            estimatedValue,
            qrData
        } = req.body;

        // Required fields
        if (
            !farmerName ||
            !mobile ||
            !crop ||
            quantity === undefined ||
            !unit ||
            !mandi ||
            !bookingDate ||
            !slot ||
            !token ||
            !confirmationCode
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required booking details."
            });
        }

        // Check duplicate token
        const existingBooking = await pool.query(
            "SELECT id FROM bookings WHERE token = $1 LIMIT 1",
            [token]
        );

        if (existingBooking.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message: "Booking token already exists."
            });
        }

        // Create booking
        const result = await pool.query(
            `
            INSERT INTO bookings (
                guest_id,
                farmer_name,
                mobile,
                farmer_id,
                crop,
                quantity,
                unit,
                mandi,
                center,
                city,
                state,
                booking_date,
                slot,
                slot_id,
                token,
                confirmation_code,
                status,
                buyer_status,
                government_status,
                source,
                mandi_price,
                estimated_value,
                qr_data
            )
            VALUES (
                $1, $2, $3, $4, $5, $6, $7,
                $8, $9, $10, $11, $12, $13, $14,
                $15, $16, 'PENDING', $17, $18, $19,
                $20, $21, $22
            )
            RETURNING *
            `,
            [
                guestId || null,
                farmerName,
                mobile,
                farmerId || null,
                crop,
                quantity,
                unit,
                mandi,
                center || null,
                city || null,
                state || null,
                bookingDate,
                slot,
                slotId || null,
                token,
                confirmationCode,
                buyerStatus || "PENDING",
                governmentStatus || "PENDING",
                source || "IVR",
                Number(mandiPrice) || 0,
                Number(estimatedValue) || 0,
                qrData || null
            ]
        );

        return res.status(201).json({
            success: true,
            message: "IVR booking created successfully.",
            booking: result.rows[0]
        });

    } catch (error) {
        console.error("IVR booking error:", error);

        return res.status(500).json({
            success: false,
            message: "Server error while creating IVR booking."
        });
    }
});

module.exports = router;
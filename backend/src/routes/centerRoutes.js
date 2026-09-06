const express = require("express");

const ProcurementCenter = require("../models/ProcurementCenter");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();


// ========================================
// CREATE PROCUREMENT CENTER
// POST /api/centers
// MANDI OFFICER ONLY
// ========================================

router.post(
    "/",
    protect,
    authorize("MANDI_OFFICER"),
    async (req, res) => {
        try {
            const {
                name,
                district,
                state,
                address,
                capacityPerDay,
                averageProcessingTime
            } = req.body;

            if (
                !name ||
                !district ||
                !state ||
                !address ||
                !capacityPerDay
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide all required center details."
                });
            }

            const center = await ProcurementCenter.create({
                name,
                district,
                state,
                address,
                capacityPerDay,
                averageProcessingTime:
                    averageProcessingTime || 30
            });

            res.status(201).json({
                success: true,
                message: "Procurement center created successfully.",
                center
            });

        } catch (error) {
            console.error("Create center error:", error);

            res.status(500).json({
                success: false,
                message: "Server error while creating procurement center."
            });
        }
    }
);


// ========================================
// GET ALL ACTIVE CENTERS
// GET /api/centers
// FARMER / BUYER / OFFICER
// ========================================

router.get(
    "/",
    protect,
    async (req, res) => {
        try {
            const centers = await ProcurementCenter.find({
                isActive: true
            }).sort({
                district: 1,
                name: 1
            });

            res.status(200).json({
                success: true,
                count: centers.length,
                centers
            });

        } catch (error) {
            console.error("Get centers error:", error);

            res.status(500).json({
                success: false,
                message: "Server error while fetching centers."
            });
        }
    }
);


// ========================================
// GET SINGLE CENTER
// GET /api/centers/:id
// ========================================

router.get(
    "/:id",
    protect,
    async (req, res) => {
        try {
            const center = await ProcurementCenter.findOne({
                _id: req.params.id,
                isActive: true
            });

            if (!center) {
                return res.status(404).json({
                    success: false,
                    message: "Procurement center not found."
                });
            }

            res.status(200).json({
                success: true,
                center
            });

        } catch (error) {
            console.error("Get center error:", error);

            res.status(500).json({
                success: false,
                message: "Invalid center ID or server error."
            });
        }
    }
);


module.exports = router;
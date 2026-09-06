const express = require("express");

const FarmerProfile = require("../models/FarmerProfile");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();


// ========================================
// CREATE FARMER PROFILE
// POST /api/farmer/profile
// ========================================

router.post(
    "/profile",
    protect,
    authorize("FARMER"),
    async (req, res) => {
        try {
            const {
                kisanId,
                district,
                state,
                procurementCenter,
                cropType,
                estimatedQuantity,
                quantityUnit,
                vehicleType
            } = req.body;

            // Check required fields
            if (
                !kisanId ||
                !district ||
                !state ||
                !procurementCenter ||
                !cropType ||
                estimatedQuantity === undefined ||
                !vehicleType
            ) {
                return res.status(400).json({
                    success: false,
                    message: "Please provide all required farmer details."
                });
            }

            // Check if farmer already has a profile
            const existingProfile = await FarmerProfile.findOne({
                user: req.user.userId
            });

            if (existingProfile) {
                return res.status(409).json({
                    success: false,
                    message: "Farmer profile already exists."
                });
            }

            // Create profile
            const profile = await FarmerProfile.create({
                user: req.user.userId,
                kisanId,
                district,
                state,
                procurementCenter,
                cropType,
                estimatedQuantity,
                quantityUnit,
                vehicleType
            });

            return res.status(201).json({
                success: true,
                message: "Farmer profile created successfully.",
                profile
            });

        } catch (error) {
            console.error("Farmer profile error:", error);

            return res.status(500).json({
                success: false,
                message: "Server error while creating farmer profile."
            });
        }
    }
);


// ========================================
// GET FARMER PROFILE
// GET /api/farmer/profile
// ========================================

router.get(
    "/profile",
    protect,
    authorize("FARMER"),
    async (req, res) => {
        try {
            const profile = await FarmerProfile.findOne({
                user: req.user.userId
            }).populate(
                "user",
                "name mobile email role"
            );

            if (!profile) {
                return res.status(404).json({
                    success: false,
                    message: "Farmer profile not found."
                });
            }

            return res.status(200).json({
                success: true,
                profile
            });

        } catch (error) {
            console.error("Get profile error:", error);

            return res.status(500).json({
                success: false,
                message: "Server error while fetching profile."
            });
        }
    }
);


module.exports = router;
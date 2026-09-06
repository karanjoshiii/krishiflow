const mongoose = require("mongoose");

const farmerProfileSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true,
            unique: true
        },

        kisanId: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        district: {
            type: String,
            required: true,
            trim: true
        },

        state: {
            type: String,
            required: true,
            trim: true
        },

        procurementCenter: {
            type: String,
            required: true,
            trim: true
        },

        cropType: {
            type: String,
            required: true,
            enum: [
                "WHEAT",
                "PADDY",
                "MUSTARD",
                "MAIZE",
                "COTTON",
                "SUGARCANE",
                "OTHER"
            ]
        },

        estimatedQuantity: {
            type: Number,
            required: true,
            min: 0
        },

        quantityUnit: {
            type: String,
            enum: ["KG", "QUINTAL", "TONNE", "BAGS"],
            default: "QUINTAL"
        },

        vehicleType: {
            type: String,
            required: true,
            enum: [
                "TRACTOR_TROLLEY",
                "PICKUP_TRUCK",
                "BULLOCK_CART",
                "OTHER"
            ]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "FarmerProfile",
    farmerProfileSchema
);
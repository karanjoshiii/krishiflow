const mongoose = require("mongoose");

const procurementCenterSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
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

        address: {
            type: String,
            required: true,
            trim: true
        },

        capacityPerDay: {
            type: Number,
            required: true,
            min: 1
        },

        currentQueue: {
            type: Number,
            default: 0,
            min: 0
        },

        averageProcessingTime: {
            type: Number,
            default: 30,
            min: 1
        },

        status: {
            type: String,
            enum: ["OPEN", "BUSY", "FULL", "CLOSED"],
            default: "OPEN"
        },

        isActive: {
            type: Boolean,
            default: true
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model(
    "ProcurementCenter",
    procurementCenterSchema
);
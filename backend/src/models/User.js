const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        mobile: {
            type: String,
            required: true,
            unique: true,
            trim: true
        },

        email: {
            type: String,
            lowercase: true,
            trim: true,
            default: null
        },

        password: {
            type: String,
            required: true
        },

        role: {
            type: String,
            required: true,
            enum: [
                "FARMER",
                "BUYER",
                "GOVT_OFFICER"
            ]
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("User", userSchema);
const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

dotenv.config();

// ========================================
// DATABASE
// ========================================

const connectDB = require("./src/config/db");


// ========================================
// ROUTES
// ========================================

const authRoutes = require("./src/routes/authRoutes");
const farmerRoutes = require("./src/routes/farmerRoutes");
const centerRoutes = require("./src/routes/centerRoutes");


// ========================================
// APP
// ========================================

const app = express();


// ========================================
// CONNECT MONGODB
// ========================================

connectDB();


// ========================================
// MIDDLEWARE
// ========================================

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
    extended: true
}));


// ========================================
// HOME
// ========================================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Krishiflow Backend is Running!"
    });
});


// ========================================
// AUTHENTICATION ROUTES
// ========================================

app.use("/api/auth", authRoutes);


// ========================================
// FARMER ROUTES
// ========================================

app.use("/api/farmer", farmerRoutes);


// ========================================
// PROCUREMENT CENTER ROUTES
// ========================================

app.use("/api/centers", centerRoutes);


// ========================================
// 404 - ROUTE NOT FOUND
// ========================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found"
    });
});


// ========================================
// START SERVER
// ========================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log("-----------------------------------");
    console.log("🌾 KRISHIFLOW BACKEND");
    console.log("-----------------------------------");
    console.log(`🚀 Server: http://localhost:${PORT}`);
    console.log(`🔐 Auth: http://localhost:${PORT}/api/auth`);
    console.log(`👨‍🌾 Farmer: http://localhost:${PORT}/api/farmer`);
    console.log(`🏪 Centers: http://localhost:${PORT}/api/centers`);
    console.log("-----------------------------------");
});
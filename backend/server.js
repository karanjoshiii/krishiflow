// ========================================
// 🌾 KRISHIFLOW BACKEND SERVER
// ========================================

// ========================================
// IMPORT PACKAGES
// ========================================

const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// ========================================
// LOAD ENVIRONMENT VARIABLES
// ========================================

dotenv.config();

console.log("");
console.log("===================================");
console.log("🌾 KRISHIFLOW BACKEND STARTING");
console.log("===================================");

// ========================================
// DATABASE
// ========================================

// db.js exports:
// {
//     pool,
//     connectDB
// }

const { connectDB } = require("./src/config/db");

// ========================================
// ROUTES
// ========================================

const authRoutes = require("./src/routes/authRoutes");
const farmerRoutes = require("./src/routes/farmerRoutes");
const centerRoutes = require("./src/routes/centerRoutes");
const ivrRoutes = require("./src/routes/ivrRoutes");
const ivrBookingRoutes = require("./src/routes/ivrBookingRoutes");
const buyerRoutes = require("./src/routes/buyerRoutes");

// ========================================
// CREATE EXPRESS APP
// ========================================

const app = express();

// ========================================
// PORT
// ========================================

const PORT = process.env.PORT || 5000;

// ========================================
// CORS
// ========================================

app.use(
    cors({
        origin: "*",
        methods: ["GET", "POST", "PUT", "DELETE", "PATCH"],
        allowedHeaders: ["Content-Type", "Authorization"]
    })
);

// ========================================
// BODY PARSER
// ========================================

app.use(express.json());

app.use(
    express.urlencoded({
        extended: true
    })
);

// ========================================
// REQUEST LOGGER
// ========================================

app.use((req, res, next) => {
    console.log(
        `${new Date().toISOString()} | ${req.method} | ${req.originalUrl}`
    );

    next();
});

// ========================================
// HOME ROUTE
// ========================================

app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "KrishiFlow Backend is Running!",
        server: "Express",
        database: "Supabase PostgreSQL",
        port: PORT
    });
});

// ========================================
// HEALTH CHECK
// ========================================

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "KrishiFlow API is healthy",
        database: "Supabase PostgreSQL",
        timestamp: new Date().toISOString()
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
// IVR ROUTES
// ========================================

// Existing IVR guest registration
app.use("/api/ivr", ivrRoutes);

// ========================================
// IVR BOOKING ROUTES
// ========================================

// IVR booking creation
app.use("/api/ivr", ivrBookingRoutes);

// ========================================
// BUYER ROUTES
// ========================================

// Buyer dashboard / booking management
app.use("/api/buyer", buyerRoutes);

// ========================================
// 404 ROUTE
// ========================================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found",
        route: req.originalUrl,
        method: req.method
    });
});

// ========================================
// GLOBAL ERROR HANDLER
// ========================================

app.use((err, req, res, next) => {
    console.error("");
    console.error("===================================");
    console.error("❌ SERVER ERROR");
    console.error("===================================");
    console.error(err);
    console.error("===================================");

    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal server error"
    });
});

// ========================================
// CHECK ENVIRONMENT VARIABLES
// ========================================

const checkEnvironment = () => {
    console.log("");
    console.log("🔍 Checking environment variables...");

    const requiredVariables = [
        "DB_HOST",
        "DB_PORT",
        "DB_NAME",
        "DB_USER",
        "DB_PASSWORD",
        "JWT_SECRET"
    ];

    const missingVariables = [];

    requiredVariables.forEach((variable) => {
        if (!process.env[variable]) {
            missingVariables.push(variable);
        }
    });

    if (missingVariables.length > 0) {
        throw new Error(
            `Missing environment variables: ${missingVariables.join(", ")}`
        );
    }

    console.log("✅ Environment variables found");
};

// ========================================
// START SERVER
// ========================================

const startServer = async () => {
    try {

        // --------------------------------
        // CHECK ENVIRONMENT
        // --------------------------------

        checkEnvironment();

        // --------------------------------
        // CONNECT DATABASE
        // --------------------------------

        console.log("");
        console.log("🔌 Connecting to Supabase PostgreSQL...");

        await connectDB();

        console.log("✅ Database connection successful");

        // --------------------------------
        // START EXPRESS SERVER
        // --------------------------------

        app.listen(PORT, () => {
            console.log("");
            console.log("===================================");
            console.log("🌾 KRISHIFLOW BACKEND");
            console.log("===================================");

            console.log(
                `🚀 Server: http://localhost:${PORT}`
            );

            console.log(
                `❤️ Health: http://localhost:${PORT}/api/health`
            );

            console.log(
                `🔐 Auth: http://localhost:${PORT}/api/auth`
            );

            console.log(
                `👨‍🌾 Farmer: http://localhost:${PORT}/api/farmer`
            );

            console.log(
                `🏪 Centers: http://localhost:${PORT}/api/centers`
            );

            console.log(
                `📞 IVR: http://localhost:${PORT}/api/ivr`
            );

            console.log(
                `📅 IVR Booking: http://localhost:${PORT}/api/ivr/booking`
            );

            console.log(
                `🛒 Buyer: http://localhost:${PORT}/api/buyer`
            );

            console.log(
                `📋 Buyer Bookings: http://localhost:${PORT}/api/buyer/bookings`
            );

            console.log("===================================");
            console.log("✅ SERVER READY");
            console.log("===================================");
            console.log("");
        });

    } catch (error) {

        console.log("");
        console.log("===================================");
        console.log("❌ FAILED TO START SERVER");
        console.log("===================================");

        console.error("Error:", error.message);

        if (error.code) {
            console.error("Code:", error.code);
        }

        console.log("");
        console.log("Check your backend/.env file.");
        console.log("===================================");

        process.exit(1);
    }
};

// ========================================
// RUN
// ========================================

startServer();
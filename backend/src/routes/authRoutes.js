const express = require("express");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");

const { pool } = require("../config/db");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

/*
========================================================
TEMPORARY OTP STORAGE
========================================================

This stores pending registrations until the mobile number
is verified.

IMPORTANT:
This is suitable for development/prototype testing.

For production, OTP data should be stored in a proper
temporary store such as Redis and sent through an actual
SMS/OTP provider.
*/

const pendingRegistrations = new Map();

/*
OTP validity:
5 minutes
*/
const OTP_EXPIRY_MS = 5 * 60 * 1000;


/*
========================================================
HELPERS
========================================================
*/

function normalizeMobile(mobile) {
    return String(mobile || "")
        .replace(/\D/g, "")
        .slice(-10);
}


function isValidIndianMobile(mobile) {
    return /^[6-9]\d{9}$/.test(mobile);
}


function isValidEmail(email) {
    if (!email) {
        return true;
    }

    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}


function generateOTP() {
    return crypto.randomInt(100000, 1000000).toString();
}


function generateRegistrationId() {
    return crypto.randomUUID();
}


/*
========================================================
REGISTER STEP 1
POST /api/auth/register
========================================================

This does NOT immediately create the user.

It:

1. Validates role
2. Validates role-specific information
3. Checks whether mobile already exists
4. Generates OTP
5. Temporarily stores registration data
6. Returns a registrationId

The actual user is created only after OTP verification.
*/

router.post("/register", async (req, res) => {
    try {
        const {
            name,
            mobile,
            email,
            password,
            role,

            // Farmer details
            state,
            district,
            village,
            farmerId,

            // Buyer details
            mandiName,
            mandiLocation,
            employeeId,

            // Government officer details
            department,
            designation
        } = req.body;


        /*
        ------------------------------------------------
        BASIC VALIDATION
        ------------------------------------------------
        */

        if (!name || !mobile || !password || !role) {
            return res.status(400).json({
                success: false,
                message:
                    "Name, mobile, password and role are required."
            });
        }


        const cleanName = String(name).trim();
        const cleanMobile = normalizeMobile(mobile);
        const cleanEmail = email
            ? String(email).trim().toLowerCase()
            : null;


        if (cleanName.length < 2) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid full name."
            });
        }


        if (!isValidIndianMobile(cleanMobile)) {
            return res.status(400).json({
                success: false,
                message:
                    "Please enter a valid 10-digit Indian mobile number."
            });
        }


        if (!isValidEmail(cleanEmail)) {
            return res.status(400).json({
                success: false,
                message: "Please enter a valid email address."
            });
        }


        if (password.length < 6) {
            return res.status(400).json({
                success: false,
                message:
                    "Password must contain at least 6 characters."
            });
        }


        /*
        ------------------------------------------------
        ALLOWED ROLES
        ------------------------------------------------
        */

        const allowedRoles = [
            "FARMER",
            "BUYER",
            "GOVT_OFFICER"
        ];


        if (!allowedRoles.includes(role)) {
            return res.status(400).json({
                success: false,
                message:
                    "Invalid role. Allowed roles are FARMER, BUYER and GOVT_OFFICER."
            });
        }


        /*
        ------------------------------------------------
        ROLE-SPECIFIC VALIDATION
        ------------------------------------------------
        */

        if (role === "FARMER") {

            if (
                !state ||
                !district ||
                !village ||
                !farmerId
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Farmer registration requires state, district, village and Farmer ID."
                });
            }
        }


        if (role === "BUYER") {

            if (
                !mandiName ||
                !mandiLocation ||
                !employeeId
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Buyer registration requires mandi name, mandi location and employee ID."
                });
            }
        }


        if (role === "GOVT_OFFICER") {

            if (
                !department ||
                !designation ||
                !employeeId
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Government officer registration requires department, designation and employee ID."
                });
            }
        }


        /*
        ------------------------------------------------
        CHECK EXISTING MOBILE
        ------------------------------------------------
        */

        const existingUser = await pool.query(
            `
            SELECT id
            FROM users
            WHERE mobile = $1
            `,
            [cleanMobile]
        );


        if (existingUser.rows.length > 0) {
            return res.status(409).json({
                success: false,
                message:
                    "Mobile number is already registered."
            });
        }


        /*
        ------------------------------------------------
        CHECK EXISTING EMAIL
        ------------------------------------------------
        */

        if (cleanEmail) {

            const existingEmail = await pool.query(
                `
                SELECT id
                FROM users
                WHERE LOWER(email) = LOWER($1)
                `,
                [cleanEmail]
            );


            if (existingEmail.rows.length > 0) {
                return res.status(409).json({
                    success: false,
                    message:
                        "Email address is already registered."
                });
            }
        }


        /*
        ------------------------------------------------
        HASH PASSWORD
        ------------------------------------------------
        */

        const hashedPassword = await bcrypt.hash(
            password,
            12
        );


        /*
        ------------------------------------------------
        GENERATE OTP
        ------------------------------------------------
        */

        const otp = generateOTP();

        const registrationId =
            generateRegistrationId();


        /*
        ------------------------------------------------
        STORE PENDING REGISTRATION
        ------------------------------------------------
        */

        pendingRegistrations.set(
            registrationId,
            {
                name: cleanName,
                mobile: cleanMobile,
                email: cleanEmail,
                password: hashedPassword,
                role,

                state: state
                    ? String(state).trim()
                    : null,

                district: district
                    ? String(district).trim()
                    : null,

                village: village
                    ? String(village).trim()
                    : null,

                farmerId: farmerId
                    ? String(farmerId).trim()
                    : null,

                mandiName: mandiName
                    ? String(mandiName).trim()
                    : null,

                mandiLocation: mandiLocation
                    ? String(mandiLocation).trim()
                    : null,

                employeeId: employeeId
                    ? String(employeeId).trim()
                    : null,

                department: department
                    ? String(department).trim()
                    : null,

                designation: designation
                    ? String(designation).trim()
                    : null,

                otp,
                expiresAt:
                    Date.now() + OTP_EXPIRY_MS
            }
        );


        /*
        ------------------------------------------------
        DEVELOPMENT OTP
        ------------------------------------------------

        DO NOT expose OTP like this in production.

        For now it is logged in the backend terminal so
        we can test the complete verification flow.

        Later we will connect an actual SMS provider.
        ------------------------------------------------
        */

        console.log(
            `Krishiflow OTP for ${cleanMobile}: ${otp}`
        );


        /*
        ------------------------------------------------
        RESPONSE
        ------------------------------------------------
        */

        return res.status(200).json({
            success: true,
            message:
                "Registration details accepted. OTP verification is required.",
            registrationId,

            /*
            DEVELOPMENT ONLY

            Remove this field when real SMS delivery
            is connected.
            */
            developmentOtp:
                process.env.NODE_ENV !== "production"
                    ? otp
                    : undefined
        });

    } catch (error) {

        console.error(
            "Registration error:"
        );

        console.error(error);

        return res.status(500).json({
            success: false,
            message:
                "Server error during registration."
        });
    }
});


/*
========================================================
VERIFY OTP
POST /api/auth/verify-registration
========================================================

Body:

{
    registrationId: "...",
    otp: "123456"
}

Only after successful OTP verification is the user
inserted into PostgreSQL.
*/

router.post(
    "/verify-registration",
    async (req, res) => {

        try {

            const {
                registrationId,
                otp
            } = req.body;


            if (
                !registrationId ||
                !otp
            ) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Registration ID and OTP are required."
                });
            }


            /*
            ------------------------------------------------
            FIND PENDING REGISTRATION
            ------------------------------------------------
            */

            const pending =
                pendingRegistrations.get(
                    registrationId
                );


            if (!pending) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Registration session not found or already completed."
                });
            }


            /*
            ------------------------------------------------
            CHECK OTP EXPIRY
            ------------------------------------------------
            */

            if (
                Date.now() >
                pending.expiresAt
            ) {

                pendingRegistrations.delete(
                    registrationId
                );

                return res.status(400).json({
                    success: false,
                    message:
                        "OTP has expired. Please start registration again."
                });
            }


            /*
            ------------------------------------------------
            CHECK OTP
            ------------------------------------------------
            */

            if (
                String(otp).trim() !==
                pending.otp
            ) {

                return res.status(400).json({
                    success: false,
                    message:
                        "Incorrect OTP. Please try again."
                });
            }


            /*
            ------------------------------------------------
            DOUBLE-CHECK MOBILE
            ------------------------------------------------
            */

            const existingUser =
                await pool.query(
                    `
                    SELECT id
                    FROM users
                    WHERE mobile = $1
                    `,
                    [pending.mobile]
                );


            if (
                existingUser.rows.length > 0
            ) {

                pendingRegistrations.delete(
                    registrationId
                );

                return res.status(409).json({
                    success: false,
                    message:
                        "Mobile number is already registered."
                });
            }


            /*
            ------------------------------------------------
            CREATE USER
            ------------------------------------------------

            IMPORTANT:

            We only store the fields currently present
            in your users table.

            We are NOT adding new database columns here.
            ------------------------------------------------
            */

            const result =
                await pool.query(
                    `
                    INSERT INTO users
                    (
                        name,
                        mobile,
                        email,
                        password,
                        role
                    )
                    VALUES
                    (
                        $1,
                        $2,
                        $3,
                        $4,
                        $5
                    )
                    RETURNING
                        id,
                        name,
                        mobile,
                        email,
                        role,
                        created_at
                    `,
                    [
                        pending.name,
                        pending.mobile,
                        pending.email,
                        pending.password,
                        pending.role
                    ]
                );


            const user =
                result.rows[0];


            /*
            ------------------------------------------------
            REMOVE TEMPORARY REGISTRATION
            ------------------------------------------------
            */

            pendingRegistrations.delete(
                registrationId
            );


            /*
            ------------------------------------------------
            RESPONSE
            ------------------------------------------------
            */

            return res.status(201).json({
                success: true,
                message:
                    "Mobile number verified and registration completed successfully.",
                user: {
                    id: user.id,
                    name: user.name,
                    mobile: user.mobile,
                    email: user.email,
                    role: user.role,
                    created_at:
                        user.created_at
                }
            });

        } catch (error) {

            console.error(
                "Registration verification error:"
            );

            console.error(error);

            return res.status(500).json({
                success: false,
                message:
                    "Server error during OTP verification."
            });
        }
    }
);


/*
========================================================
RESEND OTP
POST /api/auth/resend-registration-otp
========================================================
*/

router.post(
    "/resend-registration-otp",
    async (req, res) => {

        try {

            const {
                registrationId
            } = req.body;


            if (!registrationId) {
                return res.status(400).json({
                    success: false,
                    message:
                        "Registration ID is required."
                });
            }


            const pending =
                pendingRegistrations.get(
                    registrationId
                );


            if (!pending) {
                return res.status(404).json({
                    success: false,
                    message:
                        "Registration session not found. Please start registration again."
                });
            }


            /*
            Generate new OTP
            */

            const newOtp =
                generateOTP();


            pending.otp = newOtp;

            pending.expiresAt =
                Date.now() +
                OTP_EXPIRY_MS;


            pendingRegistrations.set(
                registrationId,
                pending
            );


            /*
            Development logging only.
            */

            console.log(
                `Krishiflow new OTP for ${pending.mobile}: ${newOtp}`
            );


            return res.status(200).json({
                success: true,
                message:
                    "A new OTP has been generated.",
                developmentOtp:
                    process.env.NODE_ENV !== "production"
                        ? newOtp
                        : undefined
            });

        } catch (error) {

            console.error(
                "Resend OTP error:"
            );

            console.error(error);

            return res.status(500).json({
                success: false,
                message:
                    "Server error while generating a new OTP."
            });
        }
    }
);


/*
========================================================
LOGIN
POST /api/auth/login
========================================================
*/

router.post("/login", async (req, res) => {

    try {

        const {
            mobile,
            password
        } = req.body;


        if (!mobile || !password) {

            return res.status(400).json({
                success: false,
                message:
                    "Mobile number and password are required."
            });
        }


        const cleanMobile =
            normalizeMobile(mobile);


        if (!isValidIndianMobile(cleanMobile)) {

            return res.status(400).json({
                success: false,
                message:
                    "Please enter a valid 10-digit Indian mobile number."
            });
        }


        /*
        ------------------------------------------------
        FIND USER
        ------------------------------------------------
        */

        const result =
            await pool.query(
                `
                SELECT
                    id,
                    name,
                    mobile,
                    email,
                    password,
                    role,
                    created_at
                FROM users
                WHERE mobile = $1
                `,
                [cleanMobile]
            );


        if (result.rows.length === 0) {

            return res.status(401).json({
                success: false,
                message:
                    "Invalid mobile number or password."
            });
        }


        const user =
            result.rows[0];


        /*
        ------------------------------------------------
        PASSWORD CHECK
        ------------------------------------------------
        */

        const passwordCorrect =
            await bcrypt.compare(
                password,
                user.password
            );


        if (!passwordCorrect) {

            return res.status(401).json({
                success: false,
                message:
                    "Invalid mobile number or password."
            });
        }


        /*
        ------------------------------------------------
        JWT SECRET CHECK
        ------------------------------------------------
        */

        if (!process.env.JWT_SECRET) {

            console.error(
                "JWT_SECRET is missing."
            );

            return res.status(500).json({
                success: false,
                message:
                    "JWT configuration error."
            });
        }


        /*
        ------------------------------------------------
        CREATE JWT
        ------------------------------------------------
        */

        const token =
            jwt.sign(
                {
                    userId: user.id,
                    role: user.role
                },
                process.env.JWT_SECRET,
                {
                    expiresIn: "7d"
                }
            );


        /*
        ------------------------------------------------
        LOGIN SUCCESS
        ------------------------------------------------
        */

        return res.status(200).json({

            success: true,

            message:
                "Login successful.",

            token,

            user: {
                id: user.id,
                name: user.name,
                mobile: user.mobile,
                email: user.email,
                role: user.role,
                created_at:
                    user.created_at
            }
        });

    } catch (error) {

        console.error(
            "Login error:"
        );

        console.error(error);

        return res.status(500).json({
            success: false,
            message:
                "Server error during login."
        });
    }
});


/*
========================================================
PROTECTED FARMER TEST
GET /api/auth/farmer
========================================================
*/

router.get(
    "/farmer",
    protect,
    authorize("FARMER"),
    (req, res) => {

        res.json({
            success: true,
            message:
                "Welcome to the Farmer Portal!",
            user: req.user
        });
    }
);


/*
========================================================
PROTECTED BUYER TEST
GET /api/auth/buyer
========================================================
*/

router.get(
    "/buyer",
    protect,
    authorize("BUYER"),
    (req, res) => {

        res.json({
            success: true,
            message:
                "Welcome to the Buyer / Mandi Officer Dashboard!",
            user: req.user
        });
    }
);


/*
========================================================
PROTECTED GOVERNMENT OFFICER TEST
GET /api/auth/govt
========================================================
*/

router.get(
    "/govt",
    protect,
    authorize("GOVT_OFFICER"),
    (req, res) => {

        res.json({
            success: true,
            message:
                "Welcome to the Government Officer Dashboard!",
            user: req.user
        });
    }
);


module.exports = router;
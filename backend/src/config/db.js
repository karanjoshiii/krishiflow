const { Pool } = require("pg");

const pool = new Pool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    database: process.env.DB_NAME,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,

    ssl: {
        rejectUnauthorized: false
    }
});

const connectDB = async () => {
    try {
        const client = await pool.connect();

        console.log("✅ Supabase PostgreSQL connected");

        client.release();
    } catch (error) {
        console.error("❌ PostgreSQL connection failed:");
        console.error(error.message);

        throw error;
    }
};

module.exports = {
    pool,
    connectDB
};
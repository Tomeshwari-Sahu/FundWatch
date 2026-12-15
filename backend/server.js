
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const path = require("path");
const Fund = require("./models/Fund");

require("dotenv").config({
    path: path.join(__dirname, ".env")
});

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Connect frontend
app.use(express.static(
    path.join(__dirname, "../frontend")
));

// Check backend and database connection
app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "FundWatch backend is connected!",
        database: mongoose.connection.readyState === 1
            ? "Connected"
            : "Disconnected"
    });
});

// Add a new fund
app.post("/api/funds", async (req, res) => {
    try {
        const { project, source, sender, amount,
                transactionId, purpose } = req.body;

        const fund = await Fund.create({
            project,
            source,
            sender,
            amount,
            transactionId,
            purpose
        });

        res.status(201).json(fund);

    } catch (error) {
        res.status(400).json({
            message: error.code === 11000
                ? "Transaction ID already exists"
                : error.message
        });
    }
});

// Retrieve all funds
app.get("/api/funds", async (req, res) => {
    try {
        const funds = await Fund.find()
            .sort({ createdAt: -1 });

        res.json(funds);

    } catch (error) {
        res.status(500).json({
            message: "Unable to retrieve funds"
        });
    }
});

// Server port
const PORT = process.env.PORT || 5000;

// Connect MongoDB and start server
mongoose.connect(process.env.MONGO_URI)
    .then(async () => {
        console.log("MongoDB connected successfully!");

        await Fund.init();

        app.listen(PORT, () => {
            console.log(
                `FundWatch running at http://localhost:${PORT}`
            );
        });
    })
    .catch((error) => {
        console.error("Startup failed:", error.message);
        process.exit(1);
    });

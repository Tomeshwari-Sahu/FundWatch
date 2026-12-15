const express = require("express");
const cors = require("cors");
const path = require("path");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(
    path.join(__dirname, "../frontend")
));

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        message: "FundWatch backend is connected!"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`FundWatch running at http://localhost:${PORT}`);
});

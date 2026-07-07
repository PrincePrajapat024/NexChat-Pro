const express = require("express");
const cors = require("cors");

const authRoutes = require("./routes/authRoutes");

const app = express();

// Middlewares (YE SABSE PEHLE)
app.use(cors());
app.use(express.json());

// Routes (Middleware ke baad)
app.use("/api/auth", authRoutes);

app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "NexChat Pro Backend is Running 🚀"
    });
});

module.exports = app;
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");

const app = express();

// ================================
// DATABASE CONNECTION
// ================================

require("./config/db");

// ================================
// MIDDLEWARE
// ================================

app.use(cors());

app.use(helmet());

app.use(morgan("dev"));

app.use(express.json());

app.use(express.urlencoded({ extended: true }));

// ================================
// ROUTES IMPORT
// ================================

const authRoutes = require("./routes/authRoutes");

const recordRoutes = require("./routes/recordRoutes");

const dashboardRoutes = require("./routes/dashboardRoutes");

// ================================
// HOME ROUTE
// ================================

app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        message: "Advanced CRUD Dashboard API Running Successfully"

    });

});

// ================================
// AUTH ROUTES
// ================================

app.use("/api/auth", authRoutes);

// ================================
// RECORD ROUTES
// ================================

app.use("/api/records", recordRoutes);

// ================================
// DASHBOARD ROUTES
// ================================

app.use("/api/dashboard", dashboardRoutes);

// ================================
// 404 ROUTE
// ================================

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "API Route Not Found"

    });

});

// ================================
// SERVER
// ================================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {

    console.log(`🚀 Server running on Port ${PORT}`);

});
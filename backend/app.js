console.log("Loaded routes from:", __dirname);

const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// Auth Routes
const authRoutes = require("./routes/authRoutes");
app.use("/api/auth", authRoutes);
//Poll routes
const pollRoutes = require("./routes/pollRoutes");
app.use("/api/polls", pollRoutes);


module.exports = app;

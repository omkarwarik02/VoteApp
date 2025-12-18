const express = require("express");
const router = express.Router();
const {loginController, registerController} = require("../controllers/authController");

//Registration route
router.post("/register", registerController);

//Login route
router.post("/login",loginController);

console.log("Auth routes file LOADED");

module.exports = router;
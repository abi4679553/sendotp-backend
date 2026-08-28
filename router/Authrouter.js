const express = require("express");

const { sendOtp } = require("../controller/Auth");
const { Verifyotp } = require("../controller/Verifyotp");
const forgotPassword = require("../controller/Forgetpassword")
const resetPassword = require("../controller/Resetpassword")
const login = require("../controller/Login");

const router = express.Router();

router.post("/send-otp", sendOtp);
router.post("/verify-otp", Verifyotp);
router.post("/forget-password",forgotPassword)
router.post("/reset-password",resetPassword)
router.post("/login",login)


module.exports = router;
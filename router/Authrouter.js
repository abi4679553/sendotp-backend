const express = require("express")

const {sendOtp} = require("../controller/Auth");

const router = express.Router();

router.post("/send-otp",sendOtp);

module.exports = router;
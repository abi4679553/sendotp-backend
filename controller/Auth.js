const Otp = require("../model/otp")
const user = require("../model/user")

const sendOtp = async (req, res) => {
    try {
        const { email } = req.body;

        if (!email) {
            return res.json({ success: false, message: "Email is required. Please provide an email" })
        }

        const userEmail = email.tolowercase();

        const existingUser = await Usermodel.findOne({ email: userEmail });

        if (existingUser) {
            return res.json({ success: false, message: "account already exists.please login" })
        }
        const otp = Math.floor(
            100000 + Math.random() * 900000
        );

        const expiry = new Date(
            Date.now() + 5 * 60 * 1000
        );

        const updateotp = await Otp.updateOne(
            {
                email: userEmail
            },
            {
                $set: {
                    otp: otp,
                    expiresAt: expiry
                }
            },
            {
                upsert: true
            }
        );
        if (!updateotp) {
            return res.json({ success: false, message: "Failed to save OTP. Please try again." });
        }
    }
    catch (err) {
        console.log("Error in send OTP:", err);
        return res.status(500).json({ success: false, message: "Internal server error"});
    }
};

module.exports = {sendOtp};

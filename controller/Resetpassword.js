const User = require("../model/user");
const Otp = require("../model/otp");

const resetPassword = async (req, res) => {
    try {

        const {
            email,
            otp,
            currentPassword,
            newPassword,
            confirmPassword,
        } = req.body;

        // 1. All fields check
        if (!email || !otp || !currentPassword || !newPassword || !confirmPassword) {
            return res.json({
                success: false,
                message: "All fields are required"
            });
        }

        const userEmail = email.trim().toLowerCase();

        // 2. Check OTP + Email
        const otpData = await Otp.findOne({
            email: userEmail
        });

        console.log("OTP from DB:", otpData);

        if (!otpData) {
            return res.json({
                success: false,
                message: "OTP not found"
            });
        }

        // 3. Check OTP match
        if (String(otpData.otp) !== String(otp)) {
            return res.json({
                success: false,
                message: "Invalid OTP"
            });
        }

        // 4. Find User by Email
        const user = await User.findOne({
            email: {
                $regex: `^${userEmail}$`,
                $options: "i"
            }
        });

        console.log("User from DB:", user);

        if (!user) {
            return res.json({
                success: false,
                message: "User not found"
            });
        }

        // 5. Check Old Password
        if (user.password !== currentPassword) {
            return res.json({
                success: false,
                message: "Password does not match"
            });
        }



        // 6. Set New Password
        user.password = newPassword;

     if (newPassword !== confirmPassword) {
    return res.json({
        success: false,
        message: "New password and confirm password do not match"
    });
}

        // 7. Save to Database
        await user.save();

        // 8. Delete OTP after successful password change
        await Otp.deleteOne({
            email: userEmail
        });

        return res.json({
            success: true,
            message: "Password changed successfully"
        });

    } catch (error) {

        console.log(error);

        return res.status(500).json({
            success: false,
            message: "Server error",
            error: error.message
        });
    }
};

module.exports = resetPassword;
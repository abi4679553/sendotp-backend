const UserModel = require('../model/user')


const login  = async (req , res) => {
    try{
       const {email,password} = req.body

       console.log({email ,password})

        if(!email || !password){
            return res.json({success : false , message : "Please enter email and password"})
        }

        const user = await UserModel.findOne({email})

        if(!user){
            return res.json({success : false , message : "Invalied email and password"})
        }

        if(user.password !== password){
             return res.json({success : false , message : "Invalied email and password"})
        }

        const saveSession = {
            id : String(user._id),
            fullName : user.name,
            email : user.email,
            contact : user.contact,
            role : user.role
        }

        req.session.user = saveSession

        // Save session
        req.session.save((err) => {
            if (err) {
                console.log("Session save error:", err);
                return res.json({success: false,message: "Session Error, contact your support team"});
            }
            return res.json({success: true,message: "Login successful",data: saveSession});
        });
    }
    catch(err){
        console.log("Error in login", err)
       return res.json({success : false ,  message: "Something went wrong while logging in. Please try again later."})
    }
}








module.exports = login;
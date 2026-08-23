const {mongoose} = require("mongoose")

const connectDb = async(mongoose) =>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("database connected successfully")
    }
    catch(err){
        console.log("database not connected! ")
    }
}

module.exports = connectDb;
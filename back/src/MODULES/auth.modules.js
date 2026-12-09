const mongoose = require("mongoose");

const authSchema = new mongoose.Schema({
    name:{
        type: String,
        required: [true,"name most be provided"],
        unique: true,
    },
    email:{
        type: String,
        required: [true,"eamil most be provided"],
        unique: true,
    },
    password:{
        type: String,
        required: [true,"passsword most be provided"],
       
    },
    role:{
        type: String,
        enum:["admin","user"],
        default:"user"
    },
    image:{
        type: String
    }
});

const AuthModels = mongoose.model("auth",authSchema);

module.exports = AuthModels;
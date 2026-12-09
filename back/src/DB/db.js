const mongoose = require("mongoose");
const config = require("../CONFIG/config");

async function ConnectDB(){
   try {
    await mongoose.connect(config.mongo_uri);
    console.log("db is connected successfully");
   } catch (error) {
    console.log(error);
   }
}


module.exports = ConnectDB;
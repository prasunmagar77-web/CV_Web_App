const app = require("./src/app");
const config = require("../back/src/CONFIG/config");
const ConnectDB = require("./src/DB/db");
const ConnectCloudinary = require("./src/CONFIG/cloudinary.config");

ConnectCloudinary();

ConnectDB();

app.listen(config.port,() => {
    console.log(`http://localhost:${config.port}`);
});
require("dotenv").config();

const config = {
  mongo_uri: process.env.MONGO_URI || "",
  port: process.env.PORT || 9000,
  jwt_secret: process.env.JWT_SECRET || "",
  cloudinary: {
    CLOUDINARY_API_SECRET: process.env.CLOUDINARY_API_SECRET || "",
    CLOUDINARY_API_KEY: process.env.CLOUDINARY_API_KEY || "",
    CLOUDINARY_NAME: process.env.CLOUDINARY_NAME || "",
  },
};

module.exports = config;

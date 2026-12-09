const config = require("../CONFIG/config");
const jwt = require("jsonwebtoken");

const tokenVerification = (payload) => {
  try {
    const token = jwt.sign(payload, config.jwt_secret,{
      expiresIn:"1d"
    });
    return token;
  } catch (error) {
    console.log(error);
  }
};

module.exports = {tokenVerification};

const tokenVerification = require("../utils/tokenVerification");

const Auth = (req, res, next) => {

  const token = req.cookies.refreshToken;

  if (!token) {
    return res.status(400).json({
      msg: "invalid token",
    });
  }

  try {
    const result = tokenVerification(token);
    req.user = result;
    next();
  } catch (error) {
    res.status(400).json({
      msg: "there is an error",
    });
  }
};

module.exports = Auth;
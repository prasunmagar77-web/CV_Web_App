const AuthServices = require("../SERVICES/auth.services");
const TokenVerification = require("../utils/tokenVerification");

async function REGISTER(req, res) {
  try {
    const result = await AuthServices.register(req.body);
    return res.json(result);
  } catch (error) {
    res.status(400).json({
      msg: `there is an error:${error}`,
    });
  }
}

async function LOGIN(req, res) {
  try {
    const data = await AuthServices.login(req.body);
    const token = TokenVerification.tokenVerification(data);
    res.cookie("auth", token, {
      maxage: 86400 * 1000,
    });

    res.json(data);
  } catch (error) {
    res.status(400).json({
      msg: error.msg,
    });
  }
}

async function LOGOUT(req, res) {}

module.exports = { REGISTER, LOGIN, LOGOUT };

const express = require("express");
const AuthController = require("../CONTROLLER/auth.controller");

const AuthRoute = express.Router();

AuthRoute.post("/register", AuthController.REGISTER);

AuthRoute.post("/login", AuthController.LOGIN);

// AuthRoute.get("/logout", AuthController.LOGOUT);

module.exports = AuthRoute;

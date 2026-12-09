const express = require("express");
const UserController = require("../CONTROLLER/user.controller");



const UserRouter = express.Router();

UserRouter.post("/create-user", UserController.CREATE);



UserRouter.get("/get-user",UserController.GET);



UserRouter.get("/get-userbyid/:id", UserController.GETUSERBYID);



UserRouter.patch("/update-user/:id", UserController.UPDATEUSER);



UserRouter.delete("/delete-user/:id",UserController.DELETE);



module.exports = UserRouter;
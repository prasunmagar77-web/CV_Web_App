const express = require("express");
const OrderController = require("../CONTROLLER/order.controller");
const Auth = require("../middleware/checkToken.middleware");
const RoleBasedAuth = require("../middleware/rolebasedauth.middleware");

const orderRoute = express.Router();

orderRoute.get("/get-order", OrderController.GETORDER);

orderRoute.get("/get-by-id/:id",OrderController.GETORDERBYID);

orderRoute.post("/create-order", Auth, RoleBasedAuth("user"), OrderController.CREATEORDER);

orderRoute.put("/update-order/:id",OrderController.UPDATEORDER);

orderRoute.delete("/delete-order/:id",OrderController.DELETEORDER);

module.exports = orderRoute;
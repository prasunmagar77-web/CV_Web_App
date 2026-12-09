const express = require("express");
const ProductsController = require("../CONTROLLER/products.controller");
const Auth = require("../middleware/checkToken.middleware");
const rolebasedAuth = require("../middleware/rolebasedauth.middleware");
const Validation = require("../middleware/validator");

const ProductRoute = express.Router();

ProductRoute.post(
  "/create-products",
  Auth,
  rolebasedAuth("admin"),
  Validation,
  ProductsController.CREATE,
);

ProductRoute.get("/get-products", ProductsController.GETPRODUCTS);

ProductRoute.get("/get-by-id/:id", ProductsController.GETBYID);

ProductRoute.patch("/update-products/:id", ProductsController.UPDATEPRODUCTS);

ProductRoute.delete("/delete-products/:id", ProductsController.DELETEPRODUCTS);

module.exports = ProductRoute;
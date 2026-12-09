const express = require("express");
const AuthRoute = require("./ROUTE/auth.route");
const UserRouter = require("../src/ROUTE/user.route");
const orderRoute = require('../src/ROUTE/order.route');
const ProductRoute = require("../src/ROUTE/products.route");
const cookieParser = require("cookie-parser");
const cors = require('cors');
const multer = require("multer");

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const uploder = multer({Storage: multer.memoryStorage()});

app.use("/api/auth", AuthRoute);

app.use("/api/user",uploder.single("image"),UserRouter);

app.use("/api/products",uploder.array("image",5) ,ProductRoute);

app.use('/api/order',orderRoute);

module.exports = app;
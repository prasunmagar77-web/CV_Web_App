const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: "user",
    required: true,
  },
  orderItems: [
    {
      product: {
        type: mongoose.Schema.ObjectId,
        ref: "product",
        required: true,
      },
      quantity:{
        type:Number,
        default: 1,
        min:1
      }
    },
  ],
  status: {
    type: String,
    default: "Pending",
    enum: ["pending", "conformed", "canceled", "shipping", "delivered"],
  },
  shippingAddress: {
    city: {
      type: String,
    },
    province: {
      type: String,
    },
    street: String,
    country: {
      type: String,
      default: "Nepal",
    },
  },
  createdAt: {
    type: Date,
    default: Date.now(),
  },
  totalPrice: {
    type: Number,
    required: true,
  },
  orderNumber: {
    type: String,
    required: true,
  },
});

const orderModel = mongoose.model("order", orderSchema);

module.exports = orderModel;

const mongoose = require("mongoose");


const productSchema = new mongoose.Schema(
    {
    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: 100,
    },
    description: {
      type: String,
      required: [true, "Description is required"],
    },
    price: {
      type: Number,
      required: true,
      min: 0,
      default: 0,
    },
    category: {
      type: String,
      required: true,
      trim: true,
    },
    brand: {
      type: String,
      trim: true,
    },
    images:{
      type:[String],
    }
  },
  { timestamps: true },
)

const ProductModule =  mongoose.model("products",productSchema);

module.exports = ProductModule;
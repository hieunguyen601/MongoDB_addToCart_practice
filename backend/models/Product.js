import mongoose from "mongoose";

const productsSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    min: 0.5,
    required: true,
  },
  category: {
    type: String,
  },
  stock: {
    type: Number,
    min: 0,
    required: true,
    validate: Number.isInteger,
  },
});

const Product = mongoose.model("Product", productsSchema);
export default Product;

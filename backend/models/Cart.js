import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  productId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Products",
    required: true,
    unique: true,
  },
  quantity: {
    type: Number,
    default: 1,
    min: 1,
    validate: Number.isInteger,
  },
});

const Cart = mongoose.model("Cart", cartSchema);
export default Cart;

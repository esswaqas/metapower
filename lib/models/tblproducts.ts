 import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  Name: String,
  Category: mongoose.Schema.Types.Int32,
  Brand: mongoose.Schema.Types.Int32,
  Price: mongoose.Schema.Types.Decimal128,
  DiscountPrice: mongoose.Schema.Types.Decimal128,
  Image: String,
  Description: String,
  IsActive: Boolean
});

const tblproducts =
  mongoose.models.tblproducts ||
  mongoose.model("tblproducts", productSchema, "tblproducts");

export default tblproducts;
 import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  Name: String,
  Image: String,
  IsActive: Boolean
});

const tblBrand =
  mongoose.models.tblBrand ||
  mongoose.model("tblBrand", productSchema, "tblBrand");

export default tblBrand;
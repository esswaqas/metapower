 import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  Name: String,
  Brand: mongoose.Schema.Types.Int32,
  Image: String,
  IsActive: Boolean
});

const tblCategory =
  mongoose.models.tblCategory ||
  mongoose.model("tblCategory", productSchema, "tblCategory");

export default tblCategory;
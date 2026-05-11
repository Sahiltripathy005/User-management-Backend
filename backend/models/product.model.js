import mongoose
  from "mongoose";

const productSchema =
  new mongoose.Schema(
    {
      name: {
        type: String,
        required: true,
      },

      price: {
        type: Number,
        required: true,
      },

      image: {
        type: String,
      },

      description: {
        type: String,
      },

      specifications: {
        brand: String,
        category:
          String,
        stock: Number,
        color: String,
        weight:
          String,
        warranty:
          String,
      },
    },
    {
      timestamps: true,
    }
  );

export const Product =
  mongoose.model(
    "Product",
    productSchema
  );
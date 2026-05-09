import mongoose, { Schema, model, models } from 'mongoose';

const ProductSchema = new Schema({
  name: { type: String, required: true },
  slug: { type: String, required: true, unique: true },
  description: { type: String, required: true },
  shortDescription: { type: String },
  price: { type: Number, required: true },
  salePrice: { type: Number },
  images: [{ type: String }],
  category: { type: String, required: true },
  stock: { type: Number, default: 0 },
  variants: [
    {
      size: String,
      price: Number,
      salePrice: Number,
      stock: Number,
    },
  ],
  ingredients: [{ name: String, benefit: String }],
  usage: [String],
  benefits: [String],
  faq: [{ question: String, answer: String }],
  badges: [String], // e.g., 'Organic', 'Cruelty Free'
  isFeatured: { type: Boolean, default: false },
  ratings: {
    average: { type: Number, default: 0 },
    count: { type: Number, default: 0 },
  },
  createdAt: { type: Date, default: Date.now },
});

export const Product = models.Product || model('Product', ProductSchema);


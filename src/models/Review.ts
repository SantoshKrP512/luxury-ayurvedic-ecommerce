import mongoose, { Schema, model, models } from 'mongoose';

const ReviewSchema = new Schema({
  product: { type: Schema.Types.ObjectId, ref: 'Product', required: true },
  user: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  userName: String,
  rating: { type: Number, required: true, min: 1, max: 5 },
  comment: { type: String, required: true },
  images: [String],
  isVerified: { type: Boolean, default: false },
  createdAt: { type: Date, default: Date.now },
});

export const Review = models.Review || model('Review', ReviewSchema);


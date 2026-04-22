import mongoose from 'mongoose'

const ReviewSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
      default: '',
    },
    phone: {
      type: String,
      trim: true,
      default: '',
    },
    profession: {
      type: [String],
      enum: ['Homemaker', 'Student', 'Self-Employed', 'Services', 'Business'],
      default: [],
    },
    product: {
      type: String,
      required: [true, 'Product name is required'],
      trim: true,
      maxlength: [200, 'Product name cannot exceed 200 characters'],
    },
    review: {
      type: String,
      required: [true, 'Review text is required'],
      trim: true,
      maxlength: [2000, 'Review cannot exceed 2000 characters'],
    },
    rating: {
      type: Number,
      required: [true, 'Rating is required'],
      min: [1, 'Rating must be at least 1'],
      max: [5, 'Rating cannot exceed 5'],
    },
  },
  {
    timestamps: true,
  }
)

// Prevent model recompilation in development (hot reload)
const Review = mongoose.models.Review || mongoose.model('Review', ReviewSchema)

export default Review

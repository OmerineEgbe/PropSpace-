const mongoose = require('mongoose');
const { PROPERTY_TYPES } = require('../constants/propertyTypes');

const propertySchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      minlength: 3,
      maxlength: 120
    },
    description: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 2000
    },
    price: {
      type: Number,
      required: true,
      min: 1
    },
    city: {
      type: String,
      required: true,
      trim: true,
      index: true
    },
    country: {
      type: String,
      required: true,
      trim: true
    },
    propertyType: {
      type: String,
      required: true,
      enum: PROPERTY_TYPES,
      index: true
    },
    imageUrls: {
      type: [String],
      required: true,
      validate: {
        validator(values) {
          return Array.isArray(values) && values.length > 0;
        },
        message: 'At least one image URL is required.'
      }
    },
    authorId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    }
  },
  { timestamps: true }
);

propertySchema.index({ city: 1, price: 1 });
propertySchema.index({ authorId: 1, createdAt: -1 });
propertySchema.index({ title: 'text', description: 'text', city: 'text', country: 'text' });

module.exports = mongoose.model('Property', propertySchema);

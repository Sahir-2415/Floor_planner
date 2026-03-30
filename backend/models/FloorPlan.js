const mongoose = require('mongoose');

const floorPlanSchema = new mongoose.Schema(
  {
    // Owner reference
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    name: {
      type: String,
      required: [true, 'Plan name is required'],
      trim: true,
      default: 'Untitled Plan',
    },
    // Full layout data (rooms, walls, furniture, dimensions, etc.) stored as JSON
    layout: {
      type: mongoose.Schema.Types.Mixed,
      default: { elements: [], gridSize: 20, unit: 'ft' },
    },
    // Base64 PNG thumbnail for dashboard preview
    thumbnail: {
      type: String,
      default: '',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('FloorPlan', floorPlanSchema);

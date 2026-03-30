const express = require('express');
const router = express.Router();
const FloorPlan = require('../models/FloorPlan');
const { protect } = require('../middleware/auth');

// Plan limits per subscription tier
const PLAN_LIMITS = { free: 3, pro: 8 };

// ─────────────────────────────────────────────
// GET /api/floors  — get all plans for logged-in user
// ─────────────────────────────────────────────
router.get('/', protect, async (req, res) => {
  try {
    const plans = await FloorPlan.find({ userId: req.user._id })
      .sort({ updatedAt: -1 })
      .select('-layout'); // Exclude heavy layout from list view

    res.json(plans);
  } catch (error) {
    console.error('Get floors error:', error.message);
    res.status(500).json({ message: 'Failed to fetch floor plans' });
  }
});

// ─────────────────────────────────────────────
// GET /api/floors/:id  — get a single plan (with full layout)
// ─────────────────────────────────────────────
router.get('/:id', protect, async (req, res) => {
  try {
    const plan = await FloorPlan.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!plan) {
      return res.status(404).json({ message: 'Floor plan not found' });
    }

    res.json(plan);
  } catch (error) {
    res.status(500).json({ message: 'Failed to fetch floor plan' });
  }
});

// ─────────────────────────────────────────────
// POST /api/floors  — save a new floor plan
// ─────────────────────────────────────────────
router.post('/', protect, async (req, res) => {
  try {
    const { name, layout, thumbnail } = req.body;

    // Check plan limit based on subscription
    const limit = PLAN_LIMITS[req.user.subscription] || 3;
    const existingCount = await FloorPlan.countDocuments({ userId: req.user._id });

    if (existingCount >= limit) {
      return res.status(403).json({
        message: `Plan limit reached (${limit} plans for ${req.user.subscription} tier). Upgrade to Pro for more.`,
        limitReached: true,
      });
    }

    const plan = await FloorPlan.create({
      userId: req.user._id,
      name: name || 'Untitled Plan',
      layout,
      thumbnail: thumbnail || '',
    });

    res.status(201).json(plan);
  } catch (error) {
    console.error('Save floor error:', error.message);
    res.status(500).json({ message: 'Failed to save floor plan' });
  }
});

// ─────────────────────────────────────────────
// PUT /api/floors/:id  — update existing plan
// ─────────────────────────────────────────────
router.put('/:id', protect, async (req, res) => {
  try {
    const { name, layout, thumbnail } = req.body;

    const plan = await FloorPlan.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { name, layout, thumbnail },
      { new: true, runValidators: true }
    );

    if (!plan) {
      return res.status(404).json({ message: 'Floor plan not found' });
    }

    res.json(plan);
  } catch (error) {
    console.error('Update floor error:', error.message);
    res.status(500).json({ message: 'Failed to update floor plan' });
  }
});

// ─────────────────────────────────────────────
// DELETE /api/floors/:id  — delete a plan
// ─────────────────────────────────────────────
router.delete('/:id', protect, async (req, res) => {
  try {
    const plan = await FloorPlan.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!plan) {
      return res.status(404).json({ message: 'Floor plan not found' });
    }

    res.json({ message: 'Floor plan deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Failed to delete floor plan' });
  }
});

// ─────────────────────────────────────────────
// POST /api/floors/:id/duplicate  — duplicate a plan
// ─────────────────────────────────────────────
router.post('/:id/duplicate', protect, async (req, res) => {
  try {
    const limit = PLAN_LIMITS[req.user.subscription] || 3;
    const existingCount = await FloorPlan.countDocuments({ userId: req.user._id });

    if (existingCount >= limit) {
      return res.status(403).json({
        message: `Plan limit reached. Upgrade to Pro for more.`,
        limitReached: true,
      });
    }

    const original = await FloorPlan.findOne({
      _id: req.params.id,
      userId: req.user._id,
    });

    if (!original) {
      return res.status(404).json({ message: 'Floor plan not found' });
    }

    const duplicate = await FloorPlan.create({
      userId: req.user._id,
      name: `${original.name} (Copy)`,
      layout: original.layout,
      thumbnail: original.thumbnail,
    });

    res.status(201).json(duplicate);
  } catch (error) {
    res.status(500).json({ message: 'Failed to duplicate floor plan' });
  }
});

module.exports = router;

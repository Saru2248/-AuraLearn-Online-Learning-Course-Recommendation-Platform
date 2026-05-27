const mongoose = require('mongoose');

const ProgressSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  course: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Course',
    required: true
  },
  completedLessons: {
    type: [Number], // array of lesson indices that are completed
    default: []
  },
  overallProgress: {
    type: Number, // percentage from 0 to 100
    default: 0
  },
  lastAccessed: {
    type: Date,
    default: Date.now
  }
});

// Compound index to speed up querying specific user's course progress
ProgressSchema.index({ user: 1, course: 1 }, { unique: true });

module.exports = mongoose.model('Progress', ProgressSchema);

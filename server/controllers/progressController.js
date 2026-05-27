const Progress = require('../models/Progress');
const Course = require('../models/Course');

// @desc    Get course progress for a user
// @route   GET /api/progress/:courseId
// @access  Private
exports.getProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.params;

    let progress = await Progress.findOne({ user: userId, course: courseId });

    if (!progress) {
      // If it doesn't exist, create it (in case progress wasn't initialized on enrollment)
      progress = await Progress.create({
        user: userId,
        course: courseId,
        completedLessons: [],
        overallProgress: 0
      });
    }

    res.json({ success: true, data: progress });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update progress of a course (complete/incomplete a lesson)
// @route   PUT /api/progress/:courseId
// @access  Private
exports.updateProgress = async (req, res) => {
  try {
    const userId = req.user.id;
    const { courseId } = req.params;
    const { lessonIndex, isCompleted } = req.body; // lessonIndex is 0-indexed, isCompleted is boolean

    const course = await Course.findById(courseId);
    if (!course) {
      return res.status(404).json({ success: false, message: 'Course not found' });
    }

    let progress = await Progress.findOne({ user: userId, course: courseId });
    if (!progress) {
      progress = new Progress({
        user: userId,
        course: courseId,
        completedLessons: []
      });
    }

    // Add or remove lesson index based on completion status
    const index = parseInt(lessonIndex, 10);
    const hasBeenCompleted = progress.completedLessons.includes(index);

    if (isCompleted && !hasBeenCompleted) {
      progress.completedLessons.push(index);
    } else if (!isCompleted && hasBeenCompleted) {
      progress.completedLessons = progress.completedLessons.filter(idx => idx !== index);
    }

    // Calculate percentage progress
    const totalLessons = course.lessons.length;
    progress.overallProgress = totalLessons > 0 
      ? Math.round((progress.completedLessons.length / totalLessons) * 100)
      : 0;
    
    progress.lastAccessed = Date.now();
    await progress.save();

    res.json({
      success: true,
      message: 'Progress updated successfully',
      data: progress
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

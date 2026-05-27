const Course = require('../models/Course');
const Enrollment = require('../models/Enrollment');
const User = require('../models/User');

// @desc    Get recommended courses for the logged-in user
// @route   GET /api/recommendations
// @access  Private
exports.getRecommendations = async (req, res) => {
  try {
    const userId = req.user.id;

    // 1. Get user profile (interests and skills)
    const user = await User.findById(userId);
    if (!user) {
      return res.status(404).json({ success: false, message: 'User not found' });
    }

    const { interests = [], skills = [] } = user;

    // Convert everything to lowercase for case-insensitive matching
    const userInterests = interests.map(i => i.toLowerCase().trim());
    const userSkills = skills.map(s => s.toLowerCase().trim());

    // 2. Get user's current enrollments to exclude them
    const enrolled = await Enrollment.find({ user: userId });
    const enrolledCourseIds = enrolled.map(e => e.course.toString());

    // 3. Get all courses
    const allCourses = await Course.find({});

    // 4. Score and filter courses
    const scoredCourses = allCourses
      .filter(course => !enrolledCourseIds.includes(course._id.toString())) // Exclude enrolled
      .map(course => {
        let score = 0;

        // Score based on Category matching Interests
        if (course.category && userInterests.includes(course.category.toLowerCase().trim())) {
          score += 5; // High weight for category match
        }

        // Score based on Tags matching Skills or Interests
        if (course.tags && course.tags.length > 0) {
          course.tags.forEach(tag => {
            const formattedTag = tag.toLowerCase().trim();
            if (userSkills.includes(formattedTag)) {
              score += 3; // Medium weight for skill match
            }
            if (userInterests.includes(formattedTag)) {
              score += 2; // Low-medium weight for interest tag match
            }
          });
        }

        return {
          course,
          score
        };
      });

    // 5. Sort by score descending and return the top recommendations
    // If scores are all 0, we can fall back to returning popular or highly rated courses
    let recommendations = scoredCourses
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .map(item => item.course);

    // Fallback: If no recommendations based on score, recommend top rated courses that are not enrolled
    if (recommendations.length === 0) {
      recommendations = scoredCourses
        .sort((a, b) => b.course.rating - a.course.rating)
        .map(item => item.course)
        .slice(0, 4); // Limit to top 4 highest-rated
    } else {
      recommendations = recommendations.slice(0, 5); // Limit to top 5 recommendations
    }

    res.json({
      success: true,
      count: recommendations.length,
      data: recommendations
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

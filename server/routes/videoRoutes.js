const express = require('express');
const router = express.Router();
const { searchLessonVideo } = require('../controllers/videoController');
const { protect } = require('../middleware/auth');

// GET /api/videos/search?q=LESSON+TITLE
router.get('/search', protect, searchLessonVideo);

module.exports = router;

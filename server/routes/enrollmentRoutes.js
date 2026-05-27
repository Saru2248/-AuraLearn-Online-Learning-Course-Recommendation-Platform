const express = require('express');
const router = express.Router();
const { enrollInCourse, getMyEnrollments } = require('../controllers/enrollmentController');
const { protect } = require('../middleware/auth');

router.post('/', protect, enrollInCourse);
router.get('/my', protect, getMyEnrollments);

module.exports = router;

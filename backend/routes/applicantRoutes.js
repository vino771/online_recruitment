const express = require('express');
const { getProfile, updateProfile, getAllApplicants } = require('../controllers/applicantController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');

const router = express.Router();

router.get('/profile', authMiddleware, getProfile);
router.put('/profile', authMiddleware, updateProfile);
router.get('/', authMiddleware, adminMiddleware, getAllApplicants);

module.exports = router;

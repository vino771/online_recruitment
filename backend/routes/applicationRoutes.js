const express = require('express');
const { createApplication, getMyApplications, getApplications, getApplication, updateApplicationStatus } = require('../controllers/applicationController');
const { authMiddleware, adminMiddleware } = require('../middleware/auth');
const upload = require('../middleware/upload');

const router = express.Router();

router.post('/', authMiddleware, upload.single('resume'), createApplication);
router.get('/my', authMiddleware, getMyApplications);
router.get('/', authMiddleware, adminMiddleware, getApplications);
router.get('/:id', authMiddleware, getApplication);
router.put('/:id/status', authMiddleware, adminMiddleware, updateApplicationStatus);

module.exports = router;

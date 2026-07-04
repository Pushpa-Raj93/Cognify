const express = require('express');
const router = express.Router();
const stressController = require('../controllers/stressController');
const auth = require('../middleware/auth');

router.post('/entry', auth, stressController.addEntry);
router.get('/history', auth, stressController.getHistory);
router.get('/recommendations/latest', auth, stressController.getLatestRecommendation);
router.get('/stats', auth, stressController.getDashboardStats);

module.exports = router;

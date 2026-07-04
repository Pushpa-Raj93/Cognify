const express = require('express');
const router = express.Router();
const deviceController = require('../controllers/deviceController');
const auth = require('../middleware/auth');

// All device routes require authentication
router.use(auth);

router.get('/devices', deviceController.getDevices);
router.post('/devices/remove', deviceController.removeDevice);
router.post('/devices/rename', deviceController.renameDevice);
router.post('/devices/primary', deviceController.setPrimaryDevice);
router.post('/devices/logout-device', deviceController.logoutFromDevice);
router.post('/devices/logout-others', deviceController.logoutFromOtherDevices);

module.exports = router;

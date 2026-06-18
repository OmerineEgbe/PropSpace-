const express = require('express');
const userController = require('../controllers/userController');
const { authenticate } = require('../middleware/authMiddleware');
const { validatePasswordChange, validateProfileUpdate } = require('../validators/userValidator');

const router = express.Router();

router.use(authenticate);
router.get('/profile', userController.getProfile);
router.put('/profile', validateProfileUpdate, userController.updateProfile);
router.put('/change-password', validatePasswordChange, userController.changePassword);

module.exports = router;

/* eslint-disable no-undef */
const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');
const { upload, processImage } = require('../middleware/upload');
const {
    getMe,
    updateProfile,
    uploadProfilePicture,
    deleteProfilePicture
} = require('../controllers/userController');

router.get('/me', protect, getMe);
router.put('/profile', protect, upload, processImage, updateProfile);
router.post('/upload-avatar', protect, upload, processImage, uploadProfilePicture);
router.delete('/delete-avatar', protect, deleteProfilePicture);

module.exports = router;

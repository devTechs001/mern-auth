const User = require('../models/User');
const { cleanupOldImage } = require('../middleware/upload');

//@desc Get current user profile
//@desc GET /api/users/me
//@access Private

exports.getMe = async (req, res, next) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.status(200).json({
            success: true,
            data: user,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || 'Server Error',
        });
    }
};

//@desc update user profile
//@route PUT /api/users/profile
//@access Private

exports.updateProfile = async (req, res, next) => {
    try {
        const { name, email, bio, location, website } = req.body;
        const updateData = { name, email, bio, location, website };

        // If there's a processed image, add it to update data
        if (req.processedFile) {
            // Get current user to clean up old image
            const currentUser = await User.findById(req.user.id);
            if (currentUser.profilePicture) {
                await cleanupOldImage(currentUser.profilePicture);
            }
            updateData.profilePicture = req.processedFile.url;
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            updateData,
            { new: true, runValidators: true }
        ).select('-password');

        res.status(200).json({
            success: true,
            data: updatedUser,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || 'Server Error',
        });
    }
};

// Upload profile picture
exports.uploadProfilePicture = async (req, res) => {
    try {
        if (!req.processedFile) {
            return res.status(400).json({
                success: false,
                message: 'No image file provided',
            });
        }

        // Get current user to clean up old image
        const currentUser = await User.findById(req.user.id);
        if (currentUser.profilePicture) {
            await cleanupOldImage(currentUser.profilePicture);
        }

        // Update user with new profile picture
        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            { profilePicture: req.processedFile.url },
            { new: true, runValidators: true }
        ).select('-password');

        res.status(200).json({
            success: true,
            message: 'Profile picture updated successfully',
            data: updatedUser,
            imageUrl: req.processedFile.url
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || 'Server Error',
        });
    }
};

// Delete profile picture
exports.deleteProfilePicture = async (req, res) => {
    try {
        const currentUser = await User.findById(req.user.id);

        if (currentUser.profilePicture) {
            await cleanupOldImage(currentUser.profilePicture);
        }

        const updatedUser = await User.findByIdAndUpdate(
            req.user.id,
            { profilePicture: null },
            { new: true, runValidators: true }
        ).select('-password');

        res.status(200).json({
            success: true,
            message: 'Profile picture deleted successfully',
            data: updatedUser,
        });
    } catch (err) {
        res.status(500).json({
            success: false,
            message: err.message || 'Server Error',
        });
    }
};

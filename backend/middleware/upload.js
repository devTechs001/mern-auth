const multer = require('multer');
const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../uploads/profiles');
if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for memory storage
const storage = multer.memoryStorage();

// File filter for images only
const fileFilter = (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
        cb(null, true);
    } else {
        cb(new Error('Only image files are allowed!'), false);
    }
};

// Multer configuration
const upload = multer({
    storage: storage,
    fileFilter: fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024, // 5MB limit
    }
});

// Image processing middleware
const processImage = async (req, res, next) => {
    if (!req.file) {
        return next();
    }

    try {
        // Generate unique filename
        const filename = `profile-${req.user.id}-${Date.now()}.jpeg`;
        const filepath = path.join(uploadsDir, filename);

        // Process image with sharp
        await sharp(req.file.buffer)
            .resize(400, 400, {
                fit: 'cover',
                position: 'center'
            })
            .jpeg({ quality: 90 })
            .toFile(filepath);

        // Add processed file info to request
        req.processedFile = {
            filename: filename,
            path: filepath,
            url: `/uploads/profiles/${filename}`
        };

        next();
    } catch (error) {
        next(error);
    }
};

// Clean up old profile picture
const cleanupOldImage = async (oldImageUrl) => {
    if (oldImageUrl && oldImageUrl.startsWith('/uploads/')) {
        const oldImagePath = path.join(__dirname, '..', oldImageUrl);
        try {
            if (fs.existsSync(oldImagePath)) {
                fs.unlinkSync(oldImagePath);
            }
        } catch (error) {
            console.error('Error deleting old image:', error);
        }
    }
};

module.exports = {
    upload: upload.single('profilePicture'),
    processImage,
    cleanupOldImage
};

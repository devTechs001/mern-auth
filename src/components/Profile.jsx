
import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import {
    UserIcon,
    CameraIcon,
    PencilIcon,
    CheckIcon,
    XMarkIcon,
    EnvelopeIcon,
    CalendarIcon,
    ShieldCheckIcon,
    KeyIcon,
    TrashIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Profile = () => {
    const { user, setUser } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [isUploading, setIsUploading] = useState(false);
    const fileInputRef = useRef(null);
    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        bio: user?.bio || 'Software developer passionate about creating amazing user experiences.',
        location: user?.location || 'San Francisco, CA',
        website: user?.website || 'https://example.com'
    });
    const [previewImage, setPreviewImage] = useState(null);

    const handleInputChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleImageSelect = (e) => {
        const file = e.target.files[0];
        if (file) {
            // Validate file type
            if (!file.type.startsWith('image/')) {
                toast.error('Please select an image file');
                return;
            }

            // Validate file size (5MB)
            if (file.size > 5 * 1024 * 1024) {
                toast.error('Image size should be less than 5MB');
                return;
            }

            const reader = new FileReader();
            reader.onload = (e) => {
                setPreviewImage(e.target.result);
            };
            reader.readAsDataURL(file);

            // Upload immediately
            uploadProfilePicture(file);
        }
    };

    const uploadProfilePicture = async (file) => {
        setIsUploading(true);
        const formData = new FormData();
        formData.append('profilePicture', file);

        try {
            const response = await axios.post('/api/user/upload-avatar', formData, {
                headers: {
                    'Content-Type': 'multipart/form-data',
                },
            });

            if (response.data.success) {
                setUser(response.data.data);
                toast.success('Profile picture updated successfully!');
                setPreviewImage(null);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to upload image');
            setPreviewImage(null);
        } finally {
            setIsUploading(false);
        }
    };

    const deleteProfilePicture = async () => {
        try {
            const response = await axios.delete('/api/user/delete-avatar');
            if (response.data.success) {
                setUser(response.data.data);
                toast.success('Profile picture deleted successfully!');
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to delete image');
        }
    };

    const handleSave = async () => {
        try {
            const response = await axios.put('/api/user/profile', formData);
            if (response.data.success) {
                setUser(response.data.data);
                toast.success('Profile updated successfully!');
                setIsEditing(false);
            }
        } catch (error) {
            toast.error(error.response?.data?.message || 'Failed to update profile');
        }
    };

    const handleCancel = () => {
        setFormData({
            name: user?.name || '',
            email: user?.email || '',
            bio: user?.bio || 'Software developer passionate about creating amazing user experiences.',
            location: user?.location || 'San Francisco, CA',
            website: user?.website || 'https://example.com'
        });
        setIsEditing(false);
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
            transition: {
                duration: 0.5
            }
        }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-200">
            <div className="container mx-auto px-4">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-4xl mx-auto"
                >
                    {/* Header */}
                    <motion.div variants={itemVariants} className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Profile Settings</h1>
                        <p className="text-gray-600">Manage your account information and preferences</p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Profile Card */}
                        <motion.div variants={itemVariants} className="lg:col-span-1">
                            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100">
                                <div className="text-center">
                                    {/* Avatar */}
                                    <div className="relative inline-block mb-4">
                                        <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full flex items-center justify-center text-white text-2xl font-bold overflow-hidden relative">
                                            {previewImage ? (
                                                <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                                            ) : user?.profilePicture ? (
                                                <img
                                                    src={`http://localhost:5000${user.profilePicture}`}
                                                    alt="Profile"
                                                    className="w-full h-full object-cover"
                                                />
                                            ) : (
                                                user?.name?.charAt(0).toUpperCase() || 'U'
                                            )}
                                            {isUploading && (
                                                <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                                                    <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                                </div>
                                            )}
                                        </div>

                                        {/* Upload Button */}
                                        <label className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full cursor-pointer hover:bg-blue-700 transition-colors duration-200">
                                            <CameraIcon className="w-4 h-4" />
                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                accept="image/*"
                                                onChange={handleImageSelect}
                                                className="hidden"
                                            />
                                        </label>

                                        {/* Delete Button */}
                                        {user?.profilePicture && (
                                            <button
                                                onClick={deleteProfilePicture}
                                                className="absolute -bottom-2 -left-2 bg-red-600 text-white p-1.5 rounded-full cursor-pointer hover:bg-red-700 transition-colors duration-200"
                                                title="Delete profile picture"
                                            >
                                                <TrashIcon className="w-3 h-3" />
                                            </button>
                                        )}
                                    </div>

                                    <h2 className="text-xl font-semibold text-gray-900 mb-1">{formData.name}</h2>
                                    <p className="text-gray-600 mb-4">{formData.email}</p>

                                    {/* Stats */}
                                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-100">
                                        <div className="text-center">
                                            <p className="text-2xl font-bold text-blue-600">24</p>
                                            <p className="text-sm text-gray-600">Days Active</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-2xl font-bold text-green-600">98%</p>
                                            <p className="text-sm text-gray-600">Security Score</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Actions */}
                            <div className="bg-white rounded-xl shadow-md p-6 border border-gray-100 mt-6">
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
                                <div className="space-y-3">
                                    <button className="w-full flex items-center space-x-3 p-3 text-left rounded-lg hover:bg-gray-50 transition-colors duration-200">
                                        <KeyIcon className="w-5 h-5 text-gray-600" />
                                        <span className="text-gray-700">Change Password</span>
                                    </button>
                                    <button className="w-full flex items-center space-x-3 p-3 text-left rounded-lg hover:bg-gray-50 transition-colors duration-200">
                                        <ShieldCheckIcon className="w-5 h-5 text-gray-600" />
                                        <span className="text-gray-700">Security Settings</span>
                                    </button>
                                </div>
                            </div>
                        </motion.div>

                        {/* Profile Form */}
                        <motion.div variants={itemVariants} className="lg:col-span-2">
                            <div className="bg-white rounded-xl shadow-md border border-gray-100">
                                <div className="p-6 border-b border-gray-100">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-lg font-semibold text-gray-900">Personal Information</h3>
                                        {!isEditing ? (
                                            <button
                                                onClick={() => setIsEditing(true)}
                                                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                                            >
                                                <PencilIcon className="w-4 h-4" />
                                                <span>Edit</span>
                                            </button>
                                        ) : (
                                            <div className="flex space-x-2">
                                                <button
                                                    onClick={handleSave}
                                                    className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200"
                                                >
                                                    <CheckIcon className="w-4 h-4" />
                                                    <span>Save</span>
                                                </button>
                                                <button
                                                    onClick={handleCancel}
                                                    className="flex items-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                                                >
                                                    <XMarkIcon className="w-4 h-4" />
                                                    <span>Cancel</span>
                                                </button>
                                            </div>
                                        )}
                                    </div>
                                </div>

                                <div className="p-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        {/* Name */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Full Name
                                            </label>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                            ) : (
                                                <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                                                    <UserIcon className="w-5 h-5 text-gray-600" />
                                                    <span className="text-gray-900">{formData.name}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Email */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Email Address
                                            </label>
                                            {isEditing ? (
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                            ) : (
                                                <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                                                    <EnvelopeIcon className="w-5 h-5 text-gray-600" />
                                                    <span className="text-gray-900">{formData.email}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Location */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Location
                                            </label>
                                            {isEditing ? (
                                                <input
                                                    type="text"
                                                    name="location"
                                                    value={formData.location}
                                                    onChange={handleInputChange}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                            ) : (
                                                <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                                                    <span className="text-gray-900">{formData.location}</span>
                                                </div>
                                            )}
                                        </div>

                                        {/* Website */}
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                                Website
                                            </label>
                                            {isEditing ? (
                                                <input
                                                    type="url"
                                                    name="website"
                                                    value={formData.website}
                                                    onChange={handleInputChange}
                                                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                                />
                                            ) : (
                                                <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                                                    <a href={formData.website} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800">
                                                        {formData.website}
                                                    </a>
                                                </div>
                                            )}
                                        </div>
                                    </div>

                                    {/* Bio */}
                                    <div className="mt-6">
                                        <label className="block text-sm font-medium text-gray-700 mb-2">
                                            Bio
                                        </label>
                                        {isEditing ? (
                                            <textarea
                                                name="bio"
                                                value={formData.bio}
                                                onChange={handleInputChange}
                                                rows={4}
                                                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                            />
                                        ) : (
                                            <div className="p-3 bg-gray-50 rounded-lg">
                                                <p className="text-gray-900">{formData.bio}</p>
                                            </div>
                                        )}
                                    </div>

                                    {/* Account Info */}
                                    <div className="mt-6 pt-6 border-t border-gray-100">
                                        <h4 className="text-md font-semibold text-gray-900 mb-4">Account Information</h4>
                                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                            <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                                                <CalendarIcon className="w-5 h-5 text-gray-600" />
                                                <div>
                                                    <p className="text-sm text-gray-600">Member since</p>
                                                    <p className="text-gray-900">{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'January 2024'}</p>
                                                </div>
                                            </div>
                                            <div className="flex items-center space-x-2 p-3 bg-gray-50 rounded-lg">
                                                <ShieldCheckIcon className="w-5 h-5 text-green-600" />
                                                <div>
                                                    <p className="text-sm text-gray-600">Account Status</p>
                                                    <p className="text-green-600 font-medium">Verified</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default Profile;

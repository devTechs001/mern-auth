import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useTheme } from '../context/ThemeContext';
import {
    ShieldCheckIcon,
    BellIcon,
    PaintBrushIcon,
    GlobeAltIcon,
    DocumentArrowDownIcon,
    DocumentArrowUpIcon,
    ArrowPathIcon,
    Cog8ToothIcon,
    TrashIcon,
    ExclamationTriangleIcon,
    EyeIcon,
} from '@heroicons/react/24/outline';
import { 
    ToggleSwitch, 
    SelectInput, 
    ThemeSelector, 
    SettingCard,
    RangeSlider
} from './settings/SettingsComponents';
import SecuritySettings from './settings/SecuritySettings';
import toast from 'react-hot-toast';

const Settings = () => {
    const { 
        theme, 
        settings: themeSettings, 
        updateSetting, 
        resetSettings, 
        exportSettings, 
        importSettings 
    } = useTheme();
    
    const fileInputRef = useRef(null);
    const [activeCategory, setActiveCategory] = useState('appearance');
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
    const [showResetConfirm, setShowResetConfirm] = useState(false);

    const categories = [
        { id: 'appearance', label: 'Appearance', icon: PaintBrushIcon },
        { id: 'notifications', label: 'Notifications', icon: BellIcon },
        { id: 'privacy', label: 'Privacy', icon: EyeIcon },
        { id: 'security', label: 'Security', icon: ShieldCheckIcon },
        { id: 'language', label: 'Language', icon: GlobeAltIcon },
        { id: 'advanced', label: 'Advanced', icon: Cog8ToothIcon },
    ];

    const handleSettingChange = (setting, value) => {
        updateSetting(setting, value);
        toast.success('Setting updated successfully!');
    };

    const handleImportSettings = (event) => {
        const file = event.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                try {
                    const success = importSettings(e.target.result);
                    if (success) {
                        toast.success('Settings imported successfully!');
                    } else {
                        toast.error('Failed to import settings. Invalid file format.');
                    }
                } catch (error) {
                    toast.error('Failed to import settings.');
                }
            };
            reader.readAsText(file);
        }
        if (fileInputRef.current) {
            fileInputRef.current.value = '';
        }
    };

    const handleExportSettings = () => {
        exportSettings();
        toast.success('Settings exported successfully!');
    };

    const handleResetSettings = () => {
        resetSettings();
        setShowResetConfirm(false);
        toast.success('Settings reset to defaults!');
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: { y: 0, opacity: 1, transition: { duration: 0.5 } }
    };

    return (
        <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8 transition-colors duration-200">
            <div className="container mx-auto px-4">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    animate="visible"
                    className="max-w-7xl mx-auto"
                >
                    {/* Header */}
                    <motion.div variants={itemVariants} className="mb-8">
                        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-2">Settings</h1>
                        <p className="text-gray-600 dark:text-gray-400">Manage your account preferences and security settings</p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                        {/* Settings Navigation */}
                        <div className="lg:col-span-1">
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 p-4 sticky top-8">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Categories</h3>
                                <nav className="space-y-2">
                                    {categories.map((category) => (
                                        <button
                                            key={category.id}
                                            onClick={() => setActiveCategory(category.id)}
                                            className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors duration-200 ${
                                                activeCategory === category.id
                                                    ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400'
                                                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                                            }`}
                                        >
                                            <category.icon className="w-5 h-5" />
                                            <span className="font-medium">{category.label}</span>
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        </div>

                        {/* Settings Content */}
                        <div className="lg:col-span-3">
                            {activeCategory === 'appearance' && (
                                <div className="space-y-6">
                                    <SettingCard
                                        title="Appearance"
                                        description="Customize the look and feel of your application"
                                        icon={PaintBrushIcon}
                                    >
                                        <div className="space-y-4">
                                            <ThemeSelector
                                                theme={theme}
                                                onChange={(value) => handleSettingChange('theme', value)}
                                            />
                                            
                                            <SelectInput
                                                value={themeSettings.fontSize || 'medium'}
                                                onChange={(value) => handleSettingChange('fontSize', value)}
                                                label="Font Size"
                                                description="Choose your preferred text size"
                                                options={[
                                                    { value: 'small', label: 'Small' },
                                                    { value: 'medium', label: 'Medium' },
                                                    { value: 'large', label: 'Large' },
                                                    { value: 'extra-large', label: 'Extra Large' }
                                                ]}
                                            />
                                            
                                            <ToggleSwitch
                                                enabled={themeSettings.compactMode || false}
                                                onChange={(value) => handleSettingChange('compactMode', value)}
                                                label="Compact Mode"
                                                description="Reduce spacing and padding for a more compact interface"
                                            />
                                            
                                            <ToggleSwitch
                                                enabled={themeSettings.animations !== false}
                                                onChange={(value) => handleSettingChange('animations', value)}
                                                label="Animations"
                                                description="Enable smooth animations and transitions"
                                            />

                                            <RangeSlider
                                                value={themeSettings.uiScale || 100}
                                                onChange={(value) => handleSettingChange('uiScale', value)}
                                                min={75}
                                                max={150}
                                                step={5}
                                                label="UI Scale (%)"
                                                description="Adjust the overall size of interface elements"
                                            />
                                        </div>
                                    </SettingCard>
                                </div>
                            )}

                            {activeCategory === 'notifications' && (
                                <div className="space-y-6">
                                    <SettingCard
                                        title="Notifications"
                                        description="Choose how you want to be notified about account activity"
                                        icon={BellIcon}
                                    >
                                        <div className="space-y-4">
                                            <ToggleSwitch
                                                enabled={themeSettings.emailNotifications !== false}
                                                onChange={(value) => handleSettingChange('emailNotifications', value)}
                                                label="Email Notifications"
                                                description="Receive notifications via email"
                                            />
                                            <ToggleSwitch
                                                enabled={themeSettings.pushNotifications || false}
                                                onChange={(value) => handleSettingChange('pushNotifications', value)}
                                                label="Push Notifications"
                                                description="Receive push notifications in your browser"
                                            />
                                            <ToggleSwitch
                                                enabled={themeSettings.soundEnabled !== false}
                                                onChange={(value) => handleSettingChange('soundEnabled', value)}
                                                label="Sound Effects"
                                                description="Play sounds for notifications and interactions"
                                            />
                                            
                                            <SelectInput
                                                value={themeSettings.notificationFrequency || 'instant'}
                                                onChange={(value) => handleSettingChange('notificationFrequency', value)}
                                                label="Notification Frequency"
                                                description="How often you want to receive notifications"
                                                options={[
                                                    { value: 'instant', label: 'Instant' },
                                                    { value: 'hourly', label: 'Hourly Digest' },
                                                    { value: 'daily', label: 'Daily Digest' },
                                                    { value: 'weekly', label: 'Weekly Digest' }
                                                ]}
                                            />

                                            <RangeSlider
                                                value={themeSettings.notificationVolume || 50}
                                                onChange={(value) => handleSettingChange('notificationVolume', value)}
                                                min={0}
                                                max={100}
                                                step={5}
                                                label="Notification Volume (%)"
                                                description="Adjust the volume of notification sounds"
                                            />
                                        </div>
                                    </SettingCard>
                                </div>
                            )}

                            {activeCategory === 'privacy' && (
                                <div className="space-y-6">
                                    <SettingCard
                                        title="Privacy & Visibility"
                                        description="Control who can see your information and how your data is used"
                                        icon={EyeIcon}
                                    >
                                        <div className="space-y-4">
                                            <SelectInput
                                                value={themeSettings.profileVisibility || 'public'}
                                                onChange={(value) => handleSettingChange('profileVisibility', value)}
                                                label="Profile Visibility"
                                                description="Who can see your profile information"
                                                options={[
                                                    { value: 'public', label: 'Public' },
                                                    { value: 'private', label: 'Private' },
                                                    { value: 'friends', label: 'Friends Only' }
                                                ]}
                                            />
                                            
                                            <ToggleSwitch
                                                enabled={themeSettings.showOnlineStatus !== false}
                                                onChange={(value) => handleSettingChange('showOnlineStatus', value)}
                                                label="Show Online Status"
                                                description="Let others see when you're online"
                                            />
                                            
                                            <ToggleSwitch
                                                enabled={themeSettings.showLastSeen !== false}
                                                onChange={(value) => handleSettingChange('showLastSeen', value)}
                                                label="Show Last Seen"
                                                description="Allow others to see when you were last active"
                                            />
                                            
                                            <ToggleSwitch
                                                enabled={themeSettings.dataCollection || false}
                                                onChange={(value) => handleSettingChange('dataCollection', value)}
                                                label="Data Collection"
                                                description="Allow collection of usage data to improve the service"
                                            />

                                            <ToggleSwitch
                                                enabled={themeSettings.analyticsOptOut || false}
                                                onChange={(value) => handleSettingChange('analyticsOptOut', value)}
                                                label="Opt-out of Analytics"
                                                description="Disable anonymous usage analytics"
                                            />
                                        </div>
                                    </SettingCard>
                                </div>
                            )}

                            {activeCategory === 'security' && (
                                <SecuritySettings 
                                    settings={themeSettings} 
                                    updateSetting={handleSettingChange} 
                                />
                            )}

                            {activeCategory === 'language' && (
                                <div className="space-y-6">
                                    <SettingCard
                                        title="Language & Region"
                                        description="Set your language, timezone, and regional preferences"
                                        icon={GlobeAltIcon}
                                    >
                                        <div className="space-y-4">
                                            <SelectInput
                                                value={themeSettings.language || 'en'}
                                                onChange={(value) => handleSettingChange('language', value)}
                                                label="Language"
                                                description="Choose your preferred language"
                                                options={[
                                                    { value: 'en', label: 'English' },
                                                    { value: 'es', label: 'Español' },
                                                    { value: 'fr', label: 'Français' },
                                                    { value: 'de', label: 'Deutsch' },
                                                    { value: 'it', label: 'Italiano' },
                                                    { value: 'pt', label: 'Português' },
                                                    { value: 'ru', label: 'Русский' },
                                                    { value: 'ja', label: '日本語' },
                                                    { value: 'ko', label: '한국어' },
                                                    { value: 'zh', label: '中文' }
                                                ]}
                                            />

                                            <SelectInput
                                                value={themeSettings.dateFormat || 'MM/DD/YYYY'}
                                                onChange={(value) => handleSettingChange('dateFormat', value)}
                                                label="Date Format"
                                                description="How dates are displayed throughout the app"
                                                options={[
                                                    { value: 'MM/DD/YYYY', label: 'MM/DD/YYYY (US)' },
                                                    { value: 'DD/MM/YYYY', label: 'DD/MM/YYYY (EU)' },
                                                    { value: 'YYYY-MM-DD', label: 'YYYY-MM-DD (ISO)' },
                                                    { value: 'DD MMM YYYY', label: 'DD MMM YYYY' }
                                                ]}
                                            />

                                            <SelectInput
                                                value={themeSettings.timeFormat || '12h'}
                                                onChange={(value) => handleSettingChange('timeFormat', value)}
                                                label="Time Format"
                                                description="How time is displayed throughout the app"
                                                options={[
                                                    { value: '12h', label: '12 Hour (AM/PM)' },
                                                    { value: '24h', label: '24 Hour' }
                                                ]}
                                            />
                                        </div>
                                    </SettingCard>
                                </div>
                            )}

                            {activeCategory === 'advanced' && (
                                <div className="space-y-6">
                                    <SettingCard
                                        title="Data Management"
                                        description="Import, export, and manage your application data"
                                        icon={DocumentArrowDownIcon}
                                    >
                                        <div className="space-y-4">
                                            <div className="flex flex-col sm:flex-row gap-3">
                                                <button
                                                    onClick={handleExportSettings}
                                                    className="flex items-center justify-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
                                                >
                                                    <DocumentArrowDownIcon className="w-4 h-4" />
                                                    <span>Export Settings</span>
                                                </button>

                                                <label className="flex items-center justify-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors duration-200 cursor-pointer">
                                                    <DocumentArrowUpIcon className="w-4 h-4" />
                                                    <span>Import Settings</span>
                                                    <input
                                                        ref={fileInputRef}
                                                        type="file"
                                                        accept=".json"
                                                        onChange={handleImportSettings}
                                                        className="hidden"
                                                    />
                                                </label>

                                                <button
                                                    onClick={() => setShowResetConfirm(true)}
                                                    className="flex items-center justify-center space-x-2 px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors duration-200"
                                                >
                                                    <ArrowPathIcon className="w-4 h-4" />
                                                    <span>Reset to Defaults</span>
                                                </button>
                                            </div>

                                            <ToggleSwitch
                                                enabled={themeSettings.autoSave !== false}
                                                onChange={(value) => handleSettingChange('autoSave', value)}
                                                label="Auto-save Settings"
                                                description="Automatically save changes as you make them"
                                            />
                                        </div>
                                    </SettingCard>

                                    <SettingCard
                                        title="Advanced Features"
                                        description="Advanced features and developer options"
                                        icon={Cog8ToothIcon}
                                    >
                                        <div className="space-y-4">
                                            <ToggleSwitch
                                                enabled={themeSettings.developerMode || false}
                                                onChange={(value) => handleSettingChange('developerMode', value)}
                                                label="Developer Mode"
                                                description="Enable advanced debugging and development features"
                                            />

                                            <ToggleSwitch
                                                enabled={themeSettings.betaFeatures || false}
                                                onChange={(value) => handleSettingChange('betaFeatures', value)}
                                                label="Beta Features"
                                                description="Access experimental features before they're released"
                                            />

                                            <ToggleSwitch
                                                enabled={themeSettings.highContrast || false}
                                                onChange={(value) => handleSettingChange('highContrast', value)}
                                                label="High Contrast Mode"
                                                description="Increase contrast for better visibility"
                                            />

                                            <ToggleSwitch
                                                enabled={themeSettings.reducedMotion || false}
                                                onChange={(value) => handleSettingChange('reducedMotion', value)}
                                                label="Reduce Motion"
                                                description="Minimize animations and transitions"
                                            />
                                        </div>
                                    </SettingCard>

                                    <SettingCard
                                        title="Danger Zone"
                                        description="Irreversible and destructive actions"
                                        icon={ExclamationTriangleIcon}
                                    >
                                        <div className="border border-red-200 dark:border-red-800 rounded-lg p-4 bg-red-50 dark:bg-red-900/20">
                                            <div className="flex items-start space-x-3">
                                                <ExclamationTriangleIcon className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
                                                <div className="flex-1">
                                                    <h4 className="text-red-900 dark:text-red-100 font-medium">Delete Account</h4>
                                                    <p className="text-red-700 dark:text-red-300 text-sm mt-1">
                                                        Once you delete your account, there is no going back. Please be certain.
                                                    </p>
                                                    <button
                                                        onClick={() => setShowDeleteConfirm(true)}
                                                        className="mt-3 flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
                                                    >
                                                        <TrashIcon className="w-4 h-4" />
                                                        <span>Delete Account</span>
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    </SettingCard>
                                </div>
                            )}
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* Reset Settings Confirmation Modal */}
            {showResetConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md mx-4"
                    >
                        <div className="text-center">
                            <ArrowPathIcon className="w-12 h-12 text-orange-600 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Reset Settings</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6">
                                Are you sure you want to reset all settings to their default values? This action cannot be undone.
                            </p>
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => setShowResetConfirm(false)}
                                    className="flex-1 px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={handleResetSettings}
                                    className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors duration-200"
                                >
                                    Reset
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}

            {/* Delete Confirmation Modal */}
            {showDeleteConfirm && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="bg-white dark:bg-gray-800 rounded-xl p-6 max-w-md mx-4"
                    >
                        <div className="text-center">
                            <ExclamationTriangleIcon className="w-12 h-12 text-red-600 mx-auto mb-4" />
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Delete Account</h3>
                            <p className="text-gray-600 dark:text-gray-400 mb-6">
                                Are you sure you want to delete your account? This action cannot be undone.
                            </p>
                            <div className="flex space-x-3">
                                <button
                                    onClick={() => setShowDeleteConfirm(false)}
                                    className="flex-1 px-4 py-2 bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-400 dark:hover:bg-gray-500 transition-colors duration-200"
                                >
                                    Cancel
                                </button>
                                <button
                                    onClick={() => {
                                        toast.error('Account deletion is not implemented in this demo');
                                        setShowDeleteConfirm(false);
                                    }}
                                    className="flex-1 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors duration-200"
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Settings;

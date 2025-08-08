import { useState } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import { 
    ShieldCheckIcon,
    KeyIcon,
    DevicePhoneMobileIcon,
    ComputerDesktopIcon,
    ClockIcon,
    ExclamationTriangleIcon,
    CheckCircleIcon,
    XCircleIcon,
    EyeIcon,
    EyeSlashIcon
} from '@heroicons/react/24/outline';
import { ToggleSwitch, SettingCard, SelectInput } from './SettingsComponents';
import toast from 'react-hot-toast';

const SecuritySettings = ({ settings, updateSetting }) => {
    const { user } = useAuth();
    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [passwords, setPasswords] = useState({
        current: '',
        new: '',
        confirm: ''
    });
    const [isChangingPassword, setIsChangingPassword] = useState(false);

    const handlePasswordChange = (e) => {
        setPasswords({
            ...passwords,
            [e.target.name]: e.target.value
        });
    };

    const handlePasswordSubmit = async (e) => {
        e.preventDefault();
        
        if (passwords.new !== passwords.confirm) {
            toast.error('New passwords do not match!');
            return;
        }
        
        if (passwords.new.length < 8) {
            toast.error('Password must be at least 8 characters long!');
            return;
        }

        setIsChangingPassword(true);
        
        try {
            // Here you would make an API call to change the password
            await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate API call
            toast.success('Password changed successfully!');
            setPasswords({ current: '', new: '', confirm: '' });
        } catch (error) {
            toast.error('Failed to change password. Please try again.');
        } finally {
            setIsChangingPassword(false);
        }
    };

    const securityScore = () => {
        let score = 0;
        if (settings.twoFactorEnabled) score += 30;
        if (settings.loginAlerts) score += 20;
        if (settings.sessionTimeout !== 'never') score += 15;
        if (user?.isEmailVerified) score += 20;
        if (passwords.new && passwords.new.length >= 12) score += 15;
        return Math.min(score, 100);
    };

    const getScoreColor = (score) => {
        if (score >= 80) return 'text-green-600';
        if (score >= 60) return 'text-yellow-600';
        return 'text-red-600';
    };

    const getScoreBg = (score) => {
        if (score >= 80) return 'bg-green-100 dark:bg-green-900/20';
        if (score >= 60) return 'bg-yellow-100 dark:bg-yellow-900/20';
        return 'bg-red-100 dark:bg-red-900/20';
    };

    return (
        <div className="space-y-6">
            {/* Security Score */}
            <SettingCard
                title="Security Score"
                description="Your account security rating based on enabled features"
                icon={ShieldCheckIcon}
            >
                <div className={`p-4 rounded-lg ${getScoreBg(securityScore())}`}>
                    <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                            Security Score
                        </span>
                        <span className={`text-2xl font-bold ${getScoreColor(securityScore())}`}>
                            {securityScore()}%
                        </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                        <motion.div
                            className={`h-2 rounded-full ${
                                securityScore() >= 80 ? 'bg-green-600' :
                                securityScore() >= 60 ? 'bg-yellow-600' : 'bg-red-600'
                            }`}
                            initial={{ width: 0 }}
                            animate={{ width: `${securityScore()}%` }}
                            transition={{ duration: 1, ease: "easeOut" }}
                        />
                    </div>
                </div>
            </SettingCard>

            {/* Two-Factor Authentication */}
            <SettingCard
                title="Two-Factor Authentication"
                description="Add an extra layer of security to your account"
                icon={DevicePhoneMobileIcon}
            >
                <div className="space-y-4">
                    <ToggleSwitch
                        enabled={settings.twoFactorEnabled || false}
                        onChange={(value) => updateSetting('twoFactorEnabled', value)}
                        label="Enable Two-Factor Authentication"
                        description="Require a verification code from your phone when signing in"
                    />
                    
                    {settings.twoFactorEnabled && (
                        <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            className="pl-4 border-l-2 border-blue-200 dark:border-blue-800"
                        >
                            <div className="space-y-3">
                                <div className="flex items-center space-x-2 text-sm text-green-600 dark:text-green-400">
                                    <CheckCircleIcon className="w-4 h-4" />
                                    <span>Two-factor authentication is enabled</span>
                                </div>
                                <button className="text-sm text-blue-600 dark:text-blue-400 hover:underline">
                                    View Recovery Codes
                                </button>
                                <button className="text-sm text-red-600 dark:text-red-400 hover:underline">
                                    Disable 2FA
                                </button>
                            </div>
                        </motion.div>
                    )}
                </div>
            </SettingCard>

            {/* Login & Session Security */}
            <SettingCard
                title="Login & Session Security"
                description="Manage login alerts and session timeouts"
                icon={ClockIcon}
            >
                <div className="space-y-4">
                    <ToggleSwitch
                        enabled={settings.loginAlerts !== false}
                        onChange={(value) => updateSetting('loginAlerts', value)}
                        label="Login Alerts"
                        description="Get notified when someone logs into your account"
                    />
                    
                    <SelectInput
                        value={settings.sessionTimeout || '30'}
                        onChange={(value) => updateSetting('sessionTimeout', value)}
                        label="Session Timeout"
                        description="Automatically log out after period of inactivity"
                        options={[
                            { value: '15', label: '15 minutes' },
                            { value: '30', label: '30 minutes' },
                            { value: '60', label: '1 hour' },
                            { value: '120', label: '2 hours' },
                            { value: '480', label: '8 hours' },
                            { value: 'never', label: 'Never' }
                        ]}
                    />
                </div>
            </SettingCard>

            {/* Change Password */}
            <SettingCard
                title="Change Password"
                description="Update your account password"
                icon={KeyIcon}
            >
                <form onSubmit={handlePasswordSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
                            Current Password
                        </label>
                        <div className="relative">
                            <input
                                type={showCurrentPassword ? "text" : "password"}
                                name="current"
                                value={passwords.current}
                                onChange={handlePasswordChange}
                                className="w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowCurrentPassword(!showCurrentPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            >
                                {showCurrentPassword ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
                            New Password
                        </label>
                        <div className="relative">
                            <input
                                type={showNewPassword ? "text" : "password"}
                                name="new"
                                value={passwords.new}
                                onChange={handlePasswordChange}
                                className="w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowNewPassword(!showNewPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            >
                                {showNewPassword ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                    
                    <div>
                        <label className="block text-sm font-medium text-gray-900 dark:text-gray-100 mb-2">
                            Confirm New Password
                        </label>
                        <div className="relative">
                            <input
                                type={showConfirmPassword ? "text" : "password"}
                                name="confirm"
                                value={passwords.confirm}
                                onChange={handlePasswordChange}
                                className="w-full px-3 py-2 pr-10 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                required
                            />
                            <button
                                type="button"
                                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                                className="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
                            >
                                {showConfirmPassword ? <EyeSlashIcon className="w-4 h-4" /> : <EyeIcon className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                    
                    <button
                        type="submit"
                        disabled={isChangingPassword}
                        className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                    >
                        {isChangingPassword ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                                <span>Updating...</span>
                            </>
                        ) : (
                            <>
                                <KeyIcon className="w-4 h-4" />
                                <span>Update Password</span>
                            </>
                        )}
                    </button>
                </form>
            </SettingCard>
        </div>
    );
};

export default SecuritySettings;

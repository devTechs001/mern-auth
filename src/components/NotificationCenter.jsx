import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    BellIcon, 
    XMarkIcon,
    CheckIcon,
    InformationCircleIcon,
    ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

const NotificationCenter = () => {
    const [notifications, setNotifications] = useState([
        {
            id: 1,
            type: 'info',
            title: 'Welcome to AuthFlow!',
            message: 'Your account has been successfully created.',
            timestamp: new Date(Date.now() - 5 * 60 * 1000),
            read: false
        },
        {
            id: 2,
            type: 'success',
            title: 'Profile Updated',
            message: 'Your profile information has been saved.',
            timestamp: new Date(Date.now() - 30 * 60 * 1000),
            read: false
        },
        {
            id: 3,
            type: 'warning',
            title: 'Security Alert',
            message: 'New login detected from Chrome on Windows.',
            timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
            read: true
        }
    ]);
    const [isOpen, setIsOpen] = useState(false);

    const unreadCount = notifications.filter(n => !n.read).length;

    const markAsRead = (id) => {
        setNotifications(prev => 
            prev.map(notification => 
                notification.id === id 
                    ? { ...notification, read: true }
                    : notification
            )
        );
    };

    const markAllAsRead = () => {
        setNotifications(prev => 
            prev.map(notification => ({ ...notification, read: true }))
        );
    };

    const removeNotification = (id) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    };

    const getIcon = (type) => {
        switch (type) {
            case 'success':
                return <CheckIcon className="w-5 h-5 text-green-600" />;
            case 'warning':
                return <ExclamationTriangleIcon className="w-5 h-5 text-yellow-600" />;
            case 'error':
                return <ExclamationTriangleIcon className="w-5 h-5 text-red-600" />;
            default:
                return <InformationCircleIcon className="w-5 h-5 text-blue-600" />;
        }
    };

    const getTimeAgo = (timestamp) => {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        const hours = Math.floor(diff / 3600000);
        const days = Math.floor(diff / 86400000);

        if (days > 0) return `${days}d ago`;
        if (hours > 0) return `${hours}h ago`;
        if (minutes > 0) return `${minutes}m ago`;
        return 'Just now';
    };

    return (
        <div className="relative">
            {/* Notification Bell */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="relative p-2 text-white hover:text-blue-200 transition-colors duration-200"
            >
                <BellIcon className="w-6 h-6" />
                {unreadCount > 0 && (
                    <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-medium"
                    >
                        {unreadCount > 9 ? '9+' : unreadCount}
                    </motion.span>
                )}
            </button>

            {/* Notification Panel */}
            <AnimatePresence>
                {isOpen && (
                    <>
                        {/* Backdrop */}
                        <div
                            className="fixed inset-0 z-40"
                            onClick={() => setIsOpen(false)}
                        />
                        
                        {/* Panel */}
                        <motion.div
                            initial={{ opacity: 0, y: -10, scale: 0.95 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -10, scale: 0.95 }}
                            className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-2xl border border-gray-200 z-50 max-h-96 overflow-hidden"
                        >
                            {/* Header */}
                            <div className="p-4 border-b border-gray-100">
                                <div className="flex items-center justify-between">
                                    <h3 className="text-lg font-semibold text-gray-900">
                                        Notifications
                                    </h3>
                                    <div className="flex items-center space-x-2">
                                        {unreadCount > 0 && (
                                            <button
                                                onClick={markAllAsRead}
                                                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                                            >
                                                Mark all read
                                            </button>
                                        )}
                                        <button
                                            onClick={() => setIsOpen(false)}
                                            className="p-1 hover:bg-gray-100 rounded-full transition-colors duration-200"
                                        >
                                            <XMarkIcon className="w-4 h-4 text-gray-500" />
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Notifications List */}
                            <div className="max-h-80 overflow-y-auto">
                                {notifications.length === 0 ? (
                                    <div className="p-8 text-center">
                                        <BellIcon className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                                        <p className="text-gray-500">No notifications yet</p>
                                    </div>
                                ) : (
                                    <div className="divide-y divide-gray-100">
                                        {notifications.map((notification) => (
                                            <motion.div
                                                key={notification.id}
                                                initial={{ opacity: 0, x: -20 }}
                                                animate={{ opacity: 1, x: 0 }}
                                                className={`p-4 hover:bg-gray-50 transition-colors duration-200 cursor-pointer ${
                                                    !notification.read ? 'bg-blue-50' : ''
                                                }`}
                                                onClick={() => markAsRead(notification.id)}
                                            >
                                                <div className="flex items-start space-x-3">
                                                    <div className="flex-shrink-0 mt-1">
                                                        {getIcon(notification.type)}
                                                    </div>
                                                    <div className="flex-1 min-w-0">
                                                        <div className="flex items-start justify-between">
                                                            <div className="flex-1">
                                                                <p className={`text-sm font-medium ${
                                                                    !notification.read ? 'text-gray-900' : 'text-gray-700'
                                                                }`}>
                                                                    {notification.title}
                                                                </p>
                                                                <p className="text-sm text-gray-600 mt-1">
                                                                    {notification.message}
                                                                </p>
                                                                <p className="text-xs text-gray-400 mt-2">
                                                                    {getTimeAgo(notification.timestamp)}
                                                                </p>
                                                            </div>
                                                            <button
                                                                onClick={(e) => {
                                                                    e.stopPropagation();
                                                                    removeNotification(notification.id);
                                                                }}
                                                                className="ml-2 p-1 hover:bg-gray-200 rounded-full transition-colors duration-200"
                                                            >
                                                                <XMarkIcon className="w-3 h-3 text-gray-400" />
                                                            </button>
                                                        </div>
                                                        {!notification.read && (
                                                            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2"></div>
                                                        )}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            {notifications.length > 0 && (
                                <div className="p-3 border-t border-gray-100 bg-gray-50">
                                    <button className="w-full text-sm text-blue-600 hover:text-blue-800 font-medium text-center">
                                        View all notifications
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </div>
    );
};

export default NotificationCenter;


import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import {
    UserIcon,
    ChartBarIcon,
    ClockIcon,
    ShieldCheckIcon,
    BellIcon,
    CogIcon,
    PlusIcon,
    ArrowTrendingUpIcon,
    CalendarDaysIcon,
    DocumentTextIcon,
    PhotoIcon,
    VideoCameraIcon,
    ChatBubbleLeftRightIcon,
    HeartIcon,
    ShareIcon,
    EyeIcon,
    StarIcon,
    TrophyIcon,
    FireIcon,
    LightBulbIcon,
    RocketLaunchIcon,
    GlobeAltIcon,
    DevicePhoneMobileIcon,
    ComputerDesktopIcon,
    MapPinIcon,
    CurrencyDollarIcon,
    ChartPieIcon,
    ArrowUpIcon,
    ArrowDownIcon,
    ExclamationTriangleIcon,
    CheckCircleIcon,
    XCircleIcon,
    InformationCircleIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState('overview');
    const [stats, setStats] = useState({
        totalLogins: 0,
        lastLogin: null,
        accountAge: 0,
        securityScore: 85
    });

    const [dashboardData, setDashboardData] = useState({
        analytics: {
            views: 12543,
            visitors: 8921,
            engagement: 76,
            conversionRate: 3.2
        },
        recentActivity: [],
        projects: [],
        notifications: [],
        quickActions: [],
        performance: {
            cpu: 45,
            memory: 62,
            storage: 78,
            network: 23
        },
        revenue: {
            today: 1250,
            thisWeek: 8750,
            thisMonth: 32400,
            growth: 12.5
        },
        chartData: {
            activityChart: {
                '7d': [
                    { day: 'Mon', logins: 12, views: 145, actions: 23 },
                    { day: 'Tue', logins: 19, views: 189, actions: 31 },
                    { day: 'Wed', logins: 8, views: 98, actions: 15 },
                    { day: 'Thu', logins: 15, views: 167, actions: 28 },
                    { day: 'Fri', logins: 22, views: 234, actions: 42 },
                    { day: 'Sat', logins: 18, views: 201, actions: 35 },
                    { day: 'Sun', logins: 14, views: 156, actions: 26 }
                ],
                '30d': [
                    { day: 'Week 1', logins: 89, views: 1234, actions: 187 },
                    { day: 'Week 2', logins: 112, views: 1456, actions: 234 },
                    { day: 'Week 3', logins: 95, views: 1123, actions: 198 },
                    { day: 'Week 4', logins: 134, views: 1678, actions: 267 }
                ],
                '90d': [
                    { day: 'Month 1', logins: 456, views: 5678, actions: 892 },
                    { day: 'Month 2', logins: 523, views: 6234, actions: 1023 },
                    { day: 'Month 3', logins: 489, views: 5891, actions: 945 }
                ]
            },
            revenueChart: [
                { month: 'Jan', revenue: 28400, growth: 8.2 },
                { month: 'Feb', revenue: 31200, growth: 9.8 },
                { month: 'Mar', revenue: 29800, growth: -4.5 },
                { month: 'Apr', revenue: 34500, growth: 15.8 },
                { month: 'May', revenue: 32100, growth: -7.0 },
                { month: 'Jun', revenue: 36800, growth: 14.6 }
            ],
            trafficSources: [
                { source: 'Direct', value: 45, color: '#3B82F6' },
                { source: 'Search', value: 30, color: '#10B981' },
                { source: 'Social', value: 15, color: '#F59E0B' },
                { source: 'Email', value: 10, color: '#EF4444' }
            ]
        }
    });

    const [timeRange, setTimeRange] = useState('7d');

    useEffect(() => {
        // Simulate loading comprehensive dashboard data
        const loadDashboardData = () => {
            setStats({
                totalLogins: Math.floor(Math.random() * 100) + 20,
                lastLogin: new Date().toLocaleDateString(),
                accountAge: Math.floor(Math.random() * 365) + 30,
                securityScore: Math.floor(Math.random() * 20) + 80
            });

            setDashboardData(prev => ({
                ...prev,
                recentActivity: [
                    { id: 1, type: 'login', message: 'Logged in from Chrome', time: '2 minutes ago', icon: UserIcon },
                    { id: 2, type: 'upload', message: 'Uploaded profile picture', time: '1 hour ago', icon: PhotoIcon },
                    { id: 3, type: 'settings', message: 'Updated security settings', time: '3 hours ago', icon: ShieldCheckIcon },
                    { id: 4, type: 'message', message: 'Received 3 new messages', time: '5 hours ago', icon: ChatBubbleLeftRightIcon },
                    { id: 5, type: 'achievement', message: 'Earned "Early Adopter" badge', time: '1 day ago', icon: TrophyIcon }
                ],
                projects: [
                    { id: 1, name: 'Website Redesign', progress: 75, status: 'active', dueDate: '2024-01-15', team: 4 },
                    { id: 2, name: 'Mobile App', progress: 45, status: 'active', dueDate: '2024-02-01', team: 6 },
                    { id: 3, name: 'API Integration', progress: 90, status: 'review', dueDate: '2024-01-10', team: 3 },
                    { id: 4, name: 'Database Migration', progress: 30, status: 'planning', dueDate: '2024-02-15', team: 2 }
                ],
                notifications: [
                    { id: 1, type: 'info', title: 'System Update', message: 'New features available', time: '10 min ago' },
                    { id: 2, type: 'warning', title: 'Storage Warning', message: '85% storage used', time: '1 hour ago' },
                    { id: 3, type: 'success', title: 'Backup Complete', message: 'Daily backup successful', time: '2 hours ago' },
                    { id: 4, type: 'error', title: 'Failed Login', message: 'Suspicious login attempt blocked', time: '3 hours ago' }
                ],
                quickActions: [
                    { id: 1, name: 'Create Project', icon: PlusIcon, color: 'blue' },
                    { id: 2, name: 'Upload File', icon: DocumentTextIcon, color: 'green' },
                    { id: 3, name: 'Send Message', icon: ChatBubbleLeftRightIcon, color: 'purple' },
                    { id: 4, name: 'Schedule Meeting', icon: CalendarDaysIcon, color: 'orange' },
                    { id: 5, name: 'Generate Report', icon: ChartBarIcon, color: 'red' },
                    { id: 6, name: 'Invite User', icon: UserIcon, color: 'indigo' }
                ]
            }));
        };

        loadDashboardData();
    }, []);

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

    const StatCard = ({ icon: Icon, title, value, subtitle, color = "blue" }) => {
        const colorClasses = {
            blue: { text: 'text-blue-600', bg: 'bg-blue-100', icon: 'text-blue-600' },
            green: { text: 'text-green-600', bg: 'bg-green-100', icon: 'text-green-600' },
            purple: { text: 'text-purple-600', bg: 'bg-purple-100', icon: 'text-purple-600' },
            emerald: { text: 'text-emerald-600', bg: 'bg-emerald-100', icon: 'text-emerald-600' },
            yellow: { text: 'text-yellow-600', bg: 'bg-yellow-100', icon: 'text-yellow-600' },
            red: { text: 'text-red-600', bg: 'bg-red-100', icon: 'text-red-600' },
            gray: { text: 'text-gray-600', bg: 'bg-gray-100', icon: 'text-gray-600' },
            indigo: { text: 'text-indigo-600', bg: 'bg-indigo-100', icon: 'text-indigo-600' },
        };

        const colors = colorClasses[color] || colorClasses.blue;

        return (
            <motion.div
                variants={itemVariants}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
            >
                <div className="flex items-center justify-between">
                    <div>
                        <p className="text-sm font-medium text-gray-600">{title}</p>
                        <p className={`text-2xl font-bold ${colors.text} mt-1`}>{value}</p>
                        {subtitle && <p className="text-xs text-gray-500 mt-1">{subtitle}</p>}
                    </div>
                    <div className={`p-3 ${colors.bg} rounded-lg`}>
                        <Icon className={`w-6 h-6 ${colors.icon}`} />
                    </div>
                </div>
            </motion.div>
        );
    };

    const QuickAction = ({ icon: Icon, title, description, onClick, color = "blue" }) => {
        const colorClasses = {
            blue: { bg: 'bg-blue-100', hover: 'group-hover:bg-blue-200', icon: 'text-blue-600' },
            green: { bg: 'bg-green-100', hover: 'group-hover:bg-green-200', icon: 'text-green-600' },
            purple: { bg: 'bg-purple-100', hover: 'group-hover:bg-purple-200', icon: 'text-purple-600' },
            yellow: { bg: 'bg-yellow-100', hover: 'group-hover:bg-yellow-200', icon: 'text-yellow-600' },
            red: { bg: 'bg-red-100', hover: 'group-hover:bg-red-200', icon: 'text-red-600' },
            gray: { bg: 'bg-gray-100', hover: 'group-hover:bg-gray-200', icon: 'text-gray-600' },
        };

        const colors = colorClasses[color] || colorClasses.blue;

        return (
            <motion.button
                variants={itemVariants}
                onClick={onClick}
                className="bg-white rounded-xl shadow-md p-6 border border-gray-100 hover:shadow-lg transition-all duration-300 text-left w-full group"
            >
                <div className="flex items-start space-x-4">
                    <div className={`p-3 ${colors.bg} rounded-lg ${colors.hover} transition-colors duration-300`}>
                        <Icon className={`w-6 h-6 ${colors.icon}`} />
                    </div>
                    <div>
                        <h3 className="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                            {title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">{description}</p>
                    </div>
                </div>
            </motion.button>
        );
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
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">
                            Welcome back, {user?.name}! 👋
                        </h1>
                        <p className="text-gray-600">
                            Here's what's happening with your account today.
                        </p>
                    </motion.div>

                    {/* Dashboard Tabs */}
                    <motion.div variants={itemVariants} className="mb-8">
                        <div className="border-b border-gray-200 dark:border-gray-700">
                            <nav className="-mb-px flex space-x-8">
                                {[
                                    { id: 'overview', label: 'Overview', icon: ChartBarIcon },
                                    { id: 'analytics', label: 'Analytics', icon: ChartPieIcon },
                                    { id: 'projects', label: 'Projects', icon: RocketLaunchIcon },
                                    { id: 'activity', label: 'Activity', icon: ClockIcon }
                                ].map((tab) => (
                                    <button
                                        key={tab.id}
                                        onClick={() => setActiveTab(tab.id)}
                                        className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                                            activeTab === tab.id
                                                ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                                                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-300'
                                        }`}
                                    >
                                        <tab.icon className="w-4 h-4" />
                                        <span>{tab.label}</span>
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </motion.div>

                    {/* Overview Tab */}
                    {activeTab === 'overview' && (
                        <>
                            {/* Stats Grid */}
                            <motion.div
                                variants={itemVariants}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
                            >
                                <StatCard
                                    icon={UserIcon}
                                    title="Total Logins"
                                    value={stats.totalLogins}
                                    subtitle="All time"
                                    color="blue"
                                />
                                <StatCard
                                    icon={EyeIcon}
                                    title="Page Views"
                                    value={dashboardData.analytics.views.toLocaleString()}
                                    subtitle="This month"
                                    color="green"
                                />
                                <StatCard
                                    icon={CurrencyDollarIcon}
                                    title="Revenue"
                                    value={`$${dashboardData.revenue.thisMonth.toLocaleString()}`}
                                    subtitle={`+${dashboardData.revenue.growth}% growth`}
                                    color="purple"
                                />
                                <StatCard
                                    icon={ShieldCheckIcon}
                                    title="Security Score"
                                    value={`${stats.securityScore}%`}
                                    subtitle="Very secure"
                                    color="emerald"
                                />
                            </motion.div>

                            {/* Quick Actions Grid */}
                            <motion.div variants={itemVariants} className="mb-8">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-6">Quick Actions</h2>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
                                    {dashboardData.quickActions.map((action) => (
                                        <motion.button
                                            key={action.id}
                                            whileHover={{ scale: 1.05 }}
                                            whileTap={{ scale: 0.95 }}
                                            className={`p-4 rounded-xl border-2 border-dashed border-gray-200 dark:border-gray-700 hover:border-${action.color}-300 hover:bg-${action.color}-50 dark:hover:bg-${action.color}-900/20 transition-all duration-200 group`}
                                        >
                                            <action.icon className={`w-8 h-8 text-${action.color}-600 mx-auto mb-2 group-hover:scale-110 transition-transform duration-200`} />
                                            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">{action.name}</p>
                                        </motion.button>
                                    ))}
                                </div>
                            </motion.div>
                        </>
                    )}

                    {/* Analytics Tab */}
                    {activeTab === 'analytics' && (
                        <motion.div variants={itemVariants} className="space-y-8">
                            {/* Analytics Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                                <StatCard
                                    icon={EyeIcon}
                                    title="Total Views"
                                    value={dashboardData.analytics.views.toLocaleString()}
                                    subtitle="This month"
                                    color="blue"
                                />
                                <StatCard
                                    icon={UserIcon}
                                    title="Unique Visitors"
                                    value={dashboardData.analytics.visitors.toLocaleString()}
                                    subtitle="This month"
                                    color="green"
                                />
                                <StatCard
                                    icon={HeartIcon}
                                    title="Engagement Rate"
                                    value={`${dashboardData.analytics.engagement}%`}
                                    subtitle="Average session"
                                    color="purple"
                                />
                                <StatCard
                                    icon={TrophyIcon}
                                    title="Conversion Rate"
                                    value={`${dashboardData.analytics.conversionRate}%`}
                                    subtitle="Goals completed"
                                    color="orange"
                                />
                            </div>

                            {/* Performance Metrics */}
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">System Performance</h3>
                                    <div className="space-y-4">
                                        {Object.entries(dashboardData.performance).map(([key, value]) => (
                                            <div key={key} className="flex items-center justify-between">
                                                <span className="text-sm font-medium text-gray-600 dark:text-gray-400 capitalize">{key}</span>
                                                <div className="flex items-center space-x-3">
                                                    <div className="w-32 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                        <div
                                                            className={`h-2 rounded-full ${
                                                                value > 80 ? 'bg-red-500' :
                                                                value > 60 ? 'bg-yellow-500' : 'bg-green-500'
                                                            }`}
                                                            style={{ width: `${value}%` }}
                                                        />
                                                    </div>
                                                    <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{value}%</span>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Revenue Overview</h3>
                                    <div className="space-y-4">
                                        <div className="flex items-center justify-between p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                                            <div>
                                                <p className="text-sm text-green-600 dark:text-green-400">Today</p>
                                                <p className="text-2xl font-bold text-green-700 dark:text-green-300">${dashboardData.revenue.today}</p>
                                            </div>
                                            <ArrowUpIcon className="w-6 h-6 text-green-500" />
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                                            <div>
                                                <p className="text-sm text-blue-600 dark:text-blue-400">This Week</p>
                                                <p className="text-2xl font-bold text-blue-700 dark:text-blue-300">${dashboardData.revenue.thisWeek}</p>
                                            </div>
                                            <ArrowUpIcon className="w-6 h-6 text-blue-500" />
                                        </div>
                                        <div className="flex items-center justify-between p-4 bg-purple-50 dark:bg-purple-900/20 rounded-lg">
                                            <div>
                                                <p className="text-sm text-purple-600 dark:text-purple-400">This Month</p>
                                                <p className="text-2xl font-bold text-purple-700 dark:text-purple-300">${dashboardData.revenue.thisMonth}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-sm text-green-600 dark:text-green-400">+{dashboardData.revenue.growth}%</p>
                                                <ArrowUpIcon className="w-4 h-4 text-green-500 ml-auto" />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Projects Tab */}
                    {activeTab === 'projects' && (
                        <motion.div variants={itemVariants} className="space-y-6">
                            <div className="flex items-center justify-between">
                                <h2 className="text-xl font-semibold text-gray-900 dark:text-gray-100">Active Projects</h2>
                                <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200">
                                    <PlusIcon className="w-4 h-4" />
                                    <span>New Project</span>
                                </button>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {dashboardData.projects.map((project) => (
                                    <motion.div
                                        key={project.id}
                                        whileHover={{ scale: 1.02 }}
                                        className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700"
                                    >
                                        <div className="flex items-center justify-between mb-4">
                                            <h3 className="font-semibold text-gray-900 dark:text-gray-100">{project.name}</h3>
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                                                project.status === 'active' ? 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-400' :
                                                project.status === 'review' ? 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-400' :
                                                'bg-gray-100 text-gray-800 dark:bg-gray-900/20 dark:text-gray-400'
                                            }`}>
                                                {project.status}
                                            </span>
                                        </div>

                                        <div className="mb-4">
                                            <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
                                                <span>Progress</span>
                                                <span>{project.progress}%</span>
                                            </div>
                                            <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                                                <div
                                                    className="bg-blue-600 h-2 rounded-full transition-all duration-300"
                                                    style={{ width: `${project.progress}%` }}
                                                />
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400">
                                            <div className="flex items-center space-x-1">
                                                <UserIcon className="w-4 h-4" />
                                                <span>{project.team} members</span>
                                            </div>
                                            <div className="flex items-center space-x-1">
                                                <CalendarDaysIcon className="w-4 h-4" />
                                                <span>{project.dueDate}</span>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Activity Tab */}
                    {activeTab === 'activity' && (
                        <motion.div variants={itemVariants} className="space-y-8">
                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                                {/* Recent Activity */}
                                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Recent Activity</h3>
                                    <div className="space-y-4">
                                        {dashboardData.recentActivity.map((activity) => (
                                            <div key={activity.id} className="flex items-center space-x-3 p-3 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors duration-200">
                                                <div className="p-2 bg-blue-100 dark:bg-blue-900/20 rounded-lg">
                                                    <activity.icon className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                                </div>
                                                <div className="flex-1">
                                                    <p className="text-sm font-medium text-gray-900 dark:text-gray-100">{activity.message}</p>
                                                    <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                {/* Notifications */}
                                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-6">Notifications</h3>
                                    <div className="space-y-4">
                                        {dashboardData.notifications.map((notification) => (
                                            <div key={notification.id} className={`p-4 rounded-lg border-l-4 ${
                                                notification.type === 'info' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' :
                                                notification.type === 'warning' ? 'border-yellow-500 bg-yellow-50 dark:bg-yellow-900/20' :
                                                notification.type === 'success' ? 'border-green-500 bg-green-50 dark:bg-green-900/20' :
                                                'border-red-500 bg-red-50 dark:bg-red-900/20'
                                            }`}>
                                                <div className="flex items-start space-x-3">
                                                    <div className="flex-shrink-0">
                                                        {notification.type === 'info' && <InformationCircleIcon className="w-5 h-5 text-blue-500" />}
                                                        {notification.type === 'warning' && <ExclamationTriangleIcon className="w-5 h-5 text-yellow-500" />}
                                                        {notification.type === 'success' && <CheckCircleIcon className="w-5 h-5 text-green-500" />}
                                                        {notification.type === 'error' && <XCircleIcon className="w-5 h-5 text-red-500" />}
                                                    </div>
                                                    <div className="flex-1">
                                                        <h4 className="text-sm font-medium text-gray-900 dark:text-gray-100">{notification.title}</h4>
                                                        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{notification.message}</p>
                                                        <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">{notification.time}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {/* Activity Chart */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
                                <div className="flex items-center justify-between mb-6">
                                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">Activity Overview</h3>
                                    <div className="flex items-center space-x-2">
                                        <select
                                            value={timeRange}
                                            onChange={(e) => setTimeRange(e.target.value)}
                                            className="px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-lg text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                                        >
                                            <option value="7d">Last 7 days</option>
                                            <option value="30d">Last 30 days</option>
                                            <option value="90d">Last 90 days</option>
                                        </select>
                                    </div>
                                </div>
                                <div className="h-64 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 rounded-lg flex items-center justify-center">
                                    <div className="text-center">
                                        <ChartBarIcon className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                                        <p className="text-gray-500 dark:text-gray-400">Interactive chart coming soon</p>
                                        <p className="text-sm text-gray-400 dark:text-gray-500">Track your activity patterns and usage trends</p>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}

                    {/* Bottom Section - Always Visible */}
                    <motion.div variants={itemVariants} className="mt-8">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                            {/* Device Information */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Device Information</h3>
                                <div className="space-y-3">
                                    <div className="flex items-center space-x-3">
                                        <ComputerDesktopIcon className="w-5 h-5 text-blue-600" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Desktop</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">Chrome on Windows</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <MapPinIcon className="w-5 h-5 text-green-600" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">Location</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">San Francisco, CA</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center space-x-3">
                                        <GlobeAltIcon className="w-5 h-5 text-purple-600" />
                                        <div>
                                            <p className="text-sm font-medium text-gray-900 dark:text-gray-100">IP Address</p>
                                            <p className="text-xs text-gray-500 dark:text-gray-400">192.168.1.1</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Quick Stats */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Quick Stats</h3>
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Account Age</span>
                                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{stats.accountAge} days</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Total Logins</span>
                                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{stats.totalLogins}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Last Login</span>
                                        <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{stats.lastLogin}</span>
                                    </div>
                                    <div className="flex items-center justify-between">
                                        <span className="text-sm text-gray-600 dark:text-gray-400">Security Score</span>
                                        <span className="text-sm font-medium text-green-600">{stats.securityScore}%</span>
                                    </div>
                                </div>
                            </div>

                            {/* Storage Usage */}
                            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
                                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4">Storage Usage</h3>
                                <div className="space-y-4">
                                    <div className="text-center">
                                        <div className="relative w-24 h-24 mx-auto mb-4">
                                            <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 36 36">
                                                <path
                                                    className="text-gray-200 dark:text-gray-700"
                                                    stroke="currentColor"
                                                    strokeWidth="3"
                                                    fill="none"
                                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                />
                                                <path
                                                    className="text-blue-600"
                                                    stroke="currentColor"
                                                    strokeWidth="3"
                                                    strokeDasharray={`${dashboardData.performance.storage}, 100`}
                                                    strokeLinecap="round"
                                                    fill="none"
                                                    d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                                                />
                                            </svg>
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <span className="text-xl font-bold text-gray-900 dark:text-gray-100">{dashboardData.performance.storage}%</span>
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-600 dark:text-gray-400">7.8 GB of 10 GB used</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>
        </div>
    );
};

export default Dashboard;

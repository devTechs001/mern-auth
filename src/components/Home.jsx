
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import {
    ShieldCheckIcon,
    BoltIcon,
    LockClosedIcon,
    UserGroupIcon,
    ChartBarIcon,
    CogIcon,
    ArrowRightIcon
} from '@heroicons/react/24/outline';

const Home = () => {
    const { user } = useAuth();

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
                duration: 0.6
            }
        }
    };

    const FeatureCard = ({ icon: Icon, title, description, color = "blue" }) => {
        const colorClasses = {
            blue: { bg: 'bg-blue-100', icon: 'text-blue-600' },
            green: { bg: 'bg-green-100', icon: 'text-green-600' },
            purple: { bg: 'bg-purple-100', icon: 'text-purple-600' },
            yellow: { bg: 'bg-yellow-100', icon: 'text-yellow-600' },
            red: { bg: 'bg-red-100', icon: 'text-red-600' },
            gray: { bg: 'bg-gray-100', icon: 'text-gray-600' },
            indigo: { bg: 'bg-indigo-100', icon: 'text-indigo-600' },
        };

        const colors = colorClasses[color] || colorClasses.blue;

        return (
            <motion.div
                variants={itemVariants}
                className="bg-white rounded-xl shadow-lg p-8 border border-gray-100 hover:shadow-xl transition-shadow duration-300"
            >
                <div className="text-center">
                    <div className={`${colors.bg} rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-6`}>
                        <Icon className={`w-8 h-8 ${colors.icon}`} />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-3">{title}</h3>
                    <p className="text-gray-600 leading-relaxed">{description}</p>
                </div>
            </motion.div>
        );
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 transition-colors duration-200">
            {/* Hero Section */}
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                className="container mx-auto px-4 py-20"
            >
                <div className="max-w-6xl mx-auto">
                    {/* Hero Content */}
                    <div className="text-center mb-20">
                        <motion.div
                            variants={itemVariants}
                            className="mb-8"
                        >
                            <div className="inline-flex items-center space-x-2 bg-blue-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium mb-6">
                                <span>🚀</span>
                                <span>Modern Authentication Platform</span>
                            </div>
                        </motion.div>

                        <motion.h1
                            variants={itemVariants}
                            className="text-5xl md:text-7xl font-bold text-gray-900 dark:text-gray-100 mb-6"
                        >
                            Welcome to{' '}
                            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                                AuthFlow
                            </span>
                        </motion.h1>

                        <motion.p
                            variants={itemVariants}
                            className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-10 max-w-3xl mx-auto leading-relaxed"
                        >
                            A complete authentication system built with the MERN stack.
                            Secure, fast, and beautifully designed for modern applications.
                        </motion.p>

                        <motion.div
                            variants={itemVariants}
                            className="flex flex-col sm:flex-row gap-4 justify-center"
                        >
                            {user ? (
                                <Link
                                    to="/dashboard"
                                    className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                                >
                                    <ChartBarIcon className="w-5 h-5" />
                                    <span>Go to Dashboard</span>
                                    <ArrowRightIcon className="w-4 h-4" />
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        to="/register"
                                        className="inline-flex items-center space-x-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 shadow-lg hover:shadow-xl"
                                    >
                                        <span>Get Started</span>
                                        <ArrowRightIcon className="w-4 h-4" />
                                    </Link>
                                    <Link
                                        to="/login"
                                        className="inline-flex items-center space-x-2 bg-white text-gray-700 px-8 py-4 rounded-xl font-semibold border-2 border-gray-200 hover:border-gray-300 transition-all duration-300 shadow-md hover:shadow-lg"
                                    >
                                        <span>Sign In</span>
                                    </Link>
                                </>
                            )}
                        </motion.div>
                    </div>

                    {/* Features Grid */}
                    <motion.div
                        variants={itemVariants}
                        className="mb-20"
                    >
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                                Powerful Features
                            </h2>
                            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                                Everything you need for secure user authentication and management
                            </p>
                        </div>

                        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                            <FeatureCard
                                icon={LockClosedIcon}
                                title="Secure Authentication"
                                description="JWT-based authentication with bcrypt password hashing and secure session management"
                                color="blue"
                            />
                            <FeatureCard
                                icon={BoltIcon}
                                title="Lightning Fast"
                                description="Built with modern React and optimized for performance with lazy loading and code splitting"
                                color="yellow"
                            />
                            <FeatureCard
                                icon={ShieldCheckIcon}
                                title="Protected Routes"
                                description="Secure access control with role-based permissions and route protection"
                                color="green"
                            />
                            <FeatureCard
                                icon={UserGroupIcon}
                                title="User Management"
                                description="Complete user profile management with avatar uploads and preference settings"
                                color="purple"
                            />
                            <FeatureCard
                                icon={ChartBarIcon}
                                title="Analytics Dashboard"
                                description="Comprehensive dashboard with user statistics and activity monitoring"
                                color="indigo"
                            />
                            <FeatureCard
                                icon={CogIcon}
                                title="Customizable"
                                description="Flexible settings and configurations to match your application needs"
                                color="gray"
                            />
                        </div>
                    </motion.div>

                    {/* Tech Stack */}
                    <motion.div
                        variants={itemVariants}
                        className="bg-white rounded-2xl shadow-xl p-12 border border-gray-100"
                    >
                        <div className="text-center mb-12">
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">
                                Built with Modern Technology
                            </h2>
                            <p className="text-xl text-gray-600">
                                Powered by the MERN stack and modern development tools
                            </p>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                            {[
                                { name: 'MongoDB', color: 'green' },
                                { name: 'Express.js', color: 'gray' },
                                { name: 'React', color: 'blue' },
                                { name: 'Node.js', color: 'green' }
                            ].map((tech, index) => {
                                const colorClasses = {
                                    green: 'bg-green-100',
                                    gray: 'bg-gray-100',
                                    blue: 'bg-blue-100'
                                };

                                return (
                                    <motion.div
                                        key={tech.name}
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 * index }}
                                        className="text-center"
                                    >
                                        <div className={`w-16 h-16 ${colorClasses[tech.color] || 'bg-gray-100'} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                                            <span className="text-2xl font-bold text-gray-700">
                                                {tech.name.charAt(0)}
                                            </span>
                                        </div>
                                        <h3 className="font-semibold text-gray-800">{tech.name}</h3>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </motion.div>
        </div>
    );
};

export default Home;

import { motion } from 'framer-motion';

const LoadingSpinner = ({ size = 'md', text = 'Loading...', className = '' }) => {
    const sizeClasses = {
        sm: 'w-4 h-4',
        md: 'w-8 h-8',
        lg: 'w-12 h-12',
        xl: 'w-16 h-16'
    };

    const textSizeClasses = {
        sm: 'text-sm',
        md: 'text-base',
        lg: 'text-lg',
        xl: 'text-xl'
    };

    return (
        <div className={`flex flex-col items-center justify-center space-y-4 ${className}`}>
            <motion.div
                className={`${sizeClasses[size]} border-4 border-blue-200 border-t-blue-600 rounded-full`}
                animate={{ rotate: 360 }}
                transition={{
                    duration: 1,
                    repeat: Infinity,
                    ease: "linear"
                }}
            />
            {text && (
                <motion.p
                    className={`text-gray-600 ${textSizeClasses[size]}`}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                >
                    {text}
                </motion.p>
            )}
        </div>
    );
};

// Full page loading component
export const FullPageLoader = ({ text = 'Loading...' }) => (
    <div className="fixed inset-0 bg-white bg-opacity-90 flex items-center justify-center z-50">
        <LoadingSpinner size="xl" text={text} />
    </div>
);

// Inline loading component
export const InlineLoader = ({ text = 'Loading...', className = '' }) => (
    <div className={`py-8 ${className}`}>
        <LoadingSpinner size="md" text={text} />
    </div>
);

// Button loading state
export const ButtonLoader = ({ size = 'sm' }) => (
    <motion.div
        className={`${size === 'sm' ? 'w-4 h-4' : 'w-5 h-5'} border-2 border-white border-t-transparent rounded-full`}
        animate={{ rotate: 360 }}
        transition={{
            duration: 1,
            repeat: Infinity,
            ease: "linear"
        }}
    />
);

export default LoadingSpinner;

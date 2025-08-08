import { motion } from 'framer-motion';
import { 
    SunIcon, 
    MoonIcon, 
    ComputerDesktopIcon,
    CheckIcon,
    XMarkIcon
} from '@heroicons/react/24/outline';

// Enhanced Toggle Switch with better animations
export const ToggleSwitch = ({ enabled, onChange, label, description, disabled = false }) => (
    <div className="flex items-center justify-between py-3">
        <div className="flex-1">
            <p className={`text-sm font-medium ${
                disabled 
                    ? 'text-gray-400 dark:text-gray-500' 
                    : 'text-gray-900 dark:text-gray-100'
            }`}>
                {label}
            </p>
            {description && (
                <p className={`text-xs mt-1 ${
                    disabled 
                        ? 'text-gray-300 dark:text-gray-600' 
                        : 'text-gray-500 dark:text-gray-400'
                }`}>
                    {description}
                </p>
            )}
        </div>
        <motion.button
            onClick={() => !disabled && onChange(!enabled)}
            disabled={disabled}
            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 ${
                enabled 
                    ? 'bg-blue-600' 
                    : disabled 
                        ? 'bg-gray-200 dark:bg-gray-700' 
                        : 'bg-gray-300 dark:bg-gray-600'
            } ${disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'}`}
            whileTap={!disabled ? { scale: 0.95 } : {}}
        >
            <motion.span
                className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform duration-200 ${
                    enabled ? 'translate-x-6' : 'translate-x-1'
                }`}
                layout
            />
        </motion.button>
    </div>
);

// Enhanced Select Input with better styling
export const SelectInput = ({ value, onChange, options, label, description, disabled = false }) => (
    <div className="py-3">
        <label className={`block text-sm font-medium mb-2 ${
            disabled 
                ? 'text-gray-400 dark:text-gray-500' 
                : 'text-gray-900 dark:text-gray-100'
        }`}>
            {label}
        </label>
        {description && (
            <p className={`text-xs mb-2 ${
                disabled 
                    ? 'text-gray-300 dark:text-gray-600' 
                    : 'text-gray-500 dark:text-gray-400'
            }`}>
                {description}
            </p>
        )}
        <select
            value={value}
            onChange={(e) => !disabled && onChange(e.target.value)}
            disabled={disabled}
            className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                disabled
                    ? 'bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                    : 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100 hover:border-gray-400 dark:hover:border-gray-500'
            }`}
        >
            {options.map((option) => (
                <option key={option.value} value={option.value}>
                    {option.label}
                </option>
            ))}
        </select>
    </div>
);

// Enhanced Theme Selector with better visual feedback
export const ThemeSelector = ({ theme, onChange, disabled = false }) => (
    <div className="py-3">
        <label className={`block text-sm font-medium mb-3 ${
            disabled 
                ? 'text-gray-400 dark:text-gray-500' 
                : 'text-gray-900 dark:text-gray-100'
        }`}>
            Theme
        </label>
        <div className="grid grid-cols-3 gap-3">
            {[
                { value: 'light', label: 'Light', icon: SunIcon },
                { value: 'dark', label: 'Dark', icon: MoonIcon },
                { value: 'auto', label: 'Auto', icon: ComputerDesktopIcon }
            ].map(({ value, label, icon: Icon }) => (
                <motion.button
                    key={value}
                    onClick={() => !disabled && onChange(value)}
                    disabled={disabled}
                    className={`flex flex-col items-center p-3 rounded-lg border-2 transition-all duration-200 ${
                        theme === value
                            ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
                            : disabled
                                ? 'border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 opacity-50 cursor-not-allowed'
                                : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                    whileHover={!disabled ? { scale: 1.02 } : {}}
                    whileTap={!disabled ? { scale: 0.98 } : {}}
                >
                    <Icon className={`w-6 h-6 mb-2 ${
                        theme === value 
                            ? 'text-blue-600' 
                            : disabled
                                ? 'text-gray-400 dark:text-gray-500'
                                : 'text-gray-600 dark:text-gray-400'
                    }`} />
                    <span className={`text-sm font-medium ${
                        theme === value 
                            ? 'text-blue-600' 
                            : disabled
                                ? 'text-gray-400 dark:text-gray-500'
                                : 'text-gray-700 dark:text-gray-300'
                    }`}>
                        {label}
                    </span>
                    {theme === value && (
                        <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="absolute top-1 right-1 w-4 h-4 bg-blue-600 rounded-full flex items-center justify-center"
                        >
                            <CheckIcon className="w-2.5 h-2.5 text-white" />
                        </motion.div>
                    )}
                </motion.button>
            ))}
        </div>
    </div>
);

// Settings Card with better animations
export const SettingCard = ({ title, description, children, icon: Icon }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700 transition-colors duration-200"
    >
        <div className="mb-4">
            <div className="flex items-center space-x-3 mb-2">
                {Icon && <Icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />}
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">{title}</h3>
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400">{description}</p>
        </div>
        {children}
    </motion.div>
);

// Range Slider Component
export const RangeSlider = ({ value, onChange, min = 0, max = 100, step = 1, label, description, disabled = false }) => (
    <div className="py-3">
        <div className="flex items-center justify-between mb-2">
            <label className={`text-sm font-medium ${
                disabled 
                    ? 'text-gray-400 dark:text-gray-500' 
                    : 'text-gray-900 dark:text-gray-100'
            }`}>
                {label}
            </label>
            <span className={`text-sm ${
                disabled 
                    ? 'text-gray-400 dark:text-gray-500' 
                    : 'text-gray-600 dark:text-gray-400'
            }`}>
                {value}
            </span>
        </div>
        {description && (
            <p className={`text-xs mb-2 ${
                disabled 
                    ? 'text-gray-300 dark:text-gray-600' 
                    : 'text-gray-500 dark:text-gray-400'
            }`}>
                {description}
            </p>
        )}
        <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={value}
            onChange={(e) => !disabled && onChange(Number(e.target.value))}
            disabled={disabled}
            className={`w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-lg appearance-none cursor-pointer ${
                disabled ? 'opacity-50 cursor-not-allowed' : ''
            }`}
        />
    </div>
);

// Color Picker Component
export const ColorPicker = ({ value, onChange, label, description, disabled = false }) => (
    <div className="py-3">
        <label className={`block text-sm font-medium mb-2 ${
            disabled 
                ? 'text-gray-400 dark:text-gray-500' 
                : 'text-gray-900 dark:text-gray-100'
        }`}>
            {label}
        </label>
        {description && (
            <p className={`text-xs mb-2 ${
                disabled 
                    ? 'text-gray-300 dark:text-gray-600' 
                    : 'text-gray-500 dark:text-gray-400'
            }`}>
                {description}
            </p>
        )}
        <div className="flex items-center space-x-3">
            <input
                type="color"
                value={value}
                onChange={(e) => !disabled && onChange(e.target.value)}
                disabled={disabled}
                className={`w-12 h-12 border-2 border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer ${
                    disabled ? 'opacity-50 cursor-not-allowed' : 'hover:border-gray-400 dark:hover:border-gray-500'
                }`}
            />
            <input
                type="text"
                value={value}
                onChange={(e) => !disabled && onChange(e.target.value)}
                disabled={disabled}
                className={`flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors duration-200 ${
                    disabled
                        ? 'bg-gray-100 dark:bg-gray-700 border-gray-200 dark:border-gray-600 text-gray-400 dark:text-gray-500 cursor-not-allowed'
                        : 'bg-white dark:bg-gray-700 border-gray-300 dark:border-gray-600 text-gray-900 dark:text-gray-100'
                }`}
                placeholder="#000000"
            />
        </div>
    </div>
);

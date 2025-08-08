import { createContext, useContext, useEffect, useState } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState(() => {
        // Check localStorage first, then system preference
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme) {
            return savedTheme;
        }
        
        // Check system preference
        if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            return 'dark';
        }
        
        return 'light';
    });

    const [settings, setSettings] = useState(() => {
        const savedSettings = localStorage.getItem('appSettings');
        return savedSettings ? JSON.parse(savedSettings) : {
            // Appearance
            theme: theme,
            fontSize: 'medium',
            compactMode: false,
            animations: true,
            
            // Notifications
            emailNotifications: true,
            pushNotifications: false,
            soundEnabled: true,
            notificationFrequency: 'instant',
            
            // Privacy
            profileVisibility: 'public',
            showOnlineStatus: true,
            showLastSeen: true,
            dataCollection: false,
            
            // Accessibility
            highContrast: false,
            reducedMotion: false,
            screenReader: false,
            keyboardNavigation: true,
            
            // Language & Region
            language: 'en',
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            dateFormat: 'MM/DD/YYYY',
            timeFormat: '12h',
            
            // Advanced
            developerMode: false,
            betaFeatures: false,
            analyticsOptOut: false,
            autoSave: true,
        };
    });

    // Apply theme to document
    useEffect(() => {
        const root = document.documentElement;
        
        if (theme === 'dark') {
            root.classList.add('dark');
        } else {
            root.classList.remove('dark');
        }
        
        // Save to localStorage
        localStorage.setItem('theme', theme);
        
        // Update settings
        setSettings(prev => ({ ...prev, theme }));
    }, [theme]);

    // Save settings to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('appSettings', JSON.stringify(settings));
    }, [settings]);

    // Listen for system theme changes
    useEffect(() => {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        
        const handleChange = (e) => {
            if (!localStorage.getItem('theme')) {
                setTheme(e.matches ? 'dark' : 'light');
            }
        };

        mediaQuery.addEventListener('change', handleChange);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, []);

    const toggleTheme = () => {
        setTheme(prev => prev === 'light' ? 'dark' : 'light');
    };

    const updateSetting = (key, value) => {
        console.log(`Updating setting: ${key} = ${value}`);

        setSettings(prev => {
            const newSettings = {
                ...prev,
                [key]: value
            };
            console.log('New settings:', newSettings);
            return newSettings;
        });

        // Handle special cases
        if (key === 'theme') {
            setTheme(value);
        }
    };

    const updateMultipleSettings = (newSettings) => {
        setSettings(prev => ({
            ...prev,
            ...newSettings
        }));
    };

    const resetSettings = () => {
        const defaultSettings = {
            theme: 'light',
            fontSize: 'medium',
            compactMode: false,
            animations: true,
            emailNotifications: true,
            pushNotifications: false,
            soundEnabled: true,
            notificationFrequency: 'instant',
            profileVisibility: 'public',
            showOnlineStatus: true,
            showLastSeen: true,
            dataCollection: false,
            highContrast: false,
            reducedMotion: false,
            screenReader: false,
            keyboardNavigation: true,
            language: 'en',
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            dateFormat: 'MM/DD/YYYY',
            timeFormat: '12h',
            developerMode: false,
            betaFeatures: false,
            analyticsOptOut: false,
            autoSave: true,
        };
        
        setSettings(defaultSettings);
        setTheme('light');
        localStorage.removeItem('theme');
        localStorage.removeItem('appSettings');
    };

    const exportSettings = () => {
        const dataStr = JSON.stringify(settings, null, 2);
        const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
        
        const exportFileDefaultName = `authflow-settings-${new Date().toISOString().split('T')[0]}.json`;
        
        const linkElement = document.createElement('a');
        linkElement.setAttribute('href', dataUri);
        linkElement.setAttribute('download', exportFileDefaultName);
        linkElement.click();
    };

    const importSettings = (settingsData) => {
        try {
            const parsedSettings = typeof settingsData === 'string' 
                ? JSON.parse(settingsData) 
                : settingsData;
            
            setSettings(prev => ({
                ...prev,
                ...parsedSettings
            }));
            
            if (parsedSettings.theme) {
                setTheme(parsedSettings.theme);
            }
            
            return true;
        } catch (error) {
            console.error('Failed to import settings:', error);
            return false;
        }
    };

    const value = {
        theme,
        settings,
        toggleTheme,
        updateSetting,
        updateMultipleSettings,
        resetSettings,
        exportSettings,
        importSettings,
        isDark: theme === 'dark',
        isLight: theme === 'light',
    };

    return (
        <ThemeContext.Provider value={value}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};

export default ThemeContext;

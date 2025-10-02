// tailwind.preset.js

module.exports = {
    theme: {
        extend: {
            colors: {
                'surface': {
                    DEFAULT: '#121C19',
                    light: '#1e2d26',
                    dark: '#0a1210',
                },
                'brand': {
                    DEFAULT: '#1B5E20',
                    hover: '#2E7D32',
                    active: '#004D40',
                },
                'accent': {
                    DEFAULT: '#00E676',
                    dark: '#00C853',
                    muted: '#007038',
                },
                'text': {
                    base: '#e5e7eb',
                    muted: '#9ca3af',
                },
                'danger': '#B71C1C',
            },
            boxShadow: {
                'glow-sm': '0 0 5px rgba(0, 230, 118, 0.6)',
                'glow-md': '0 0 15px rgba(0, 230, 118, 0.8)',
                'glow-lg': '0 0 25px rgba(0, 230, 118, 1)',
                'glow-xl': '0 0 40px rgba(0, 230, 118, 1)',
            },
            keyframes: {
                pulseDot: {
                    '0%, 100%': { opacity: '1' },
                    '50%': { opacity: '.5' },
                },
                typing: {
                    '0%': { width: '0' },
                    '100%': { width: '100%' }
                }
            },
            animation: {
                'pulse-dot': 'pulseDot 1.4s infinite',
            },
            transitionDuration: {
                '400': '400ms',
            }
        },
    },
    plugins: [],
};
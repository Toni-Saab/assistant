// apps/assistant/tailwind.config.js

const themingPreset = require('@iauti/theming/tailwind-preset'); 

/** @type {import('tailwindcss').Config} */
module.exports = {
    presets: [themingPreset],
    content: [
        './{src,pages,components,app}/**/*.{ts,tsx,js,jsx,html}',
        '!./{src,pages,components,app}/**/*.{stories,spec}.{ts,tsx,js,jsx,html}',
        '../../packages/core-ui/**/*.{ts,tsx,js,jsx,html}',
        '!../../packages/core-ui/**/*.{stories,spec}.{ts,tsx,js,jsx,html}',
    ],
    theme: {
        extend: {},
    },
    plugins: [],
};
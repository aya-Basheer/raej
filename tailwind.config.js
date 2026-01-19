import defaultTheme from 'tailwindcss/defaultTheme';
import forms from '@tailwindcss/forms';

/** @type {import('tailwindcss').Config} */
export default {
    darkMode: 'class',
    content: [
        './index.html',
        './src/**/*.vue',
        './src/**/*.js',
    ],

    theme: {
        extend: {
            fontFamily: {
                sans: ['Cairo', ...defaultTheme.fontFamily.sans],
                heading: ['Poppins', ...defaultTheme.fontFamily.sans],
            },
            colors: {
                primary: '#1D71B8',
                'primary-dark': '#155a94', // Darker shade of new primary
                secondary: '#F39200',
                dark: '#333333',
                light: '#F5F5F5',
            },
        },
    },

    plugins: [forms],
};

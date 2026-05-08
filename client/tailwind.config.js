/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    light: '#9f7aea',
                    DEFAULT: '#764ba2', // Main purple
                    dark: '#553c9a',
                },
                secondary: {
                    light: '#667eea', // Lighter purple/blue
                    DEFAULT: '#5a67d8',
                    dark: '#4c51bf',
                }
            },
            fontFamily: {
                poppins: ['Poppins', 'sans-serif'],
            },
            backgroundImage: {
                'gradient-primary': 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
            }
        },
    },
    plugins: [],
}

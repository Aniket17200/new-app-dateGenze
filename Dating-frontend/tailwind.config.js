/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    darkMode: "class",
    theme: {
        extend: {
            colors: {
                "primary": "#135bec",
                "primary-content": "#ffffff",
                "secondary": "#FF4B55",
                "accent-red": "#ff4b4b",
                "accent": "#ff4b4b",
                "background-light": "#f6f6f8",
                "background-dark": "#101622",
                "surface-light": "#ffffff",
                "surface-dark": "#1a2332",
            },
            fontFamily: {
                "display": ["Plus Jakarta Sans", "sans-serif"],
                "sans": ["Plus Jakarta Sans", "sans-serif"],
            },
            borderRadius: {
                "lg": "2rem",
                "xl": "3rem",
                "2xl": "3rem",
            },
            boxShadow: {
                'soft': '0 10px 40px -10px rgba(0,0,0,0.05)',
                'glow': '0 0 20px rgba(19, 91, 236, 0.5)',
                'clay': '8px 8px 16px rgba(166, 171, 189, 0.5), -8px -8px 16px rgba(255, 255, 255, 0.8)',
                'clay-dark': '8px 8px 16px rgba(0, 0, 0, 0.3), -8px -8px 16px rgba(35, 40, 50, 0.5)',
                '3d': "0 10px 40px -10px rgba(0,0,0,0.15), 0 4px 10px -2px rgba(0,0,0,0.1)",
                "3d-hover": "0 20px 50px -10px rgba(0,0,0,0.2), 0 8px 15px -2px rgba(0,0,0,0.15)",
                '3d-active': '0 0 0 0 #0d41a8',
                "button-3d": "0 4px 0 0 rgba(0,0,0,0.1)",
                "button-3d-active": "0 0 0 0 rgba(0,0,0,0.1)",
                'card': '0 20px 40px -10px rgba(19, 91, 236, 0.08)',
                'btn-3d': '0 4px 0 0 #0e45b5, 0 10px 10px rgba(0,0,0,0.1)',
                "soft-3d": "0 20px 40px -10px rgba(19, 91, 236, 0.15), 0 0 20px rgba(0,0,0,0.05)",
                "card-hover": "0 25px 50px -12px rgba(19, 91, 236, 0.25)",
                "soft-xl": "0 20px 40px -10px rgba(19, 91, 236, 0.15)",
                'message-bubble': '0 2px 5px -1px rgba(0,0,0,0.05)',
                '3d': '0 10px 40px -10px rgba(0,0,0,0.08), 0 4px 10px -2px rgba(0,0,0,0.05)',
                '3d-hover': '0 25px 60px -12px rgba(19, 91, 236, 0.15), 0 12px 24px -4px rgba(0,0,0,0.1)',
                'inner-light': 'inset 0 2px 4px 0 rgba(255, 255, 255, 0.3)',
                'inner-dark': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.2)',
            },
            backgroundImage: {
                'grid-pattern': "linear-gradient(to right, #f0f0f0 1px, transparent 1px), linear-gradient(to bottom, #f0f0f0 1px, transparent 1px)",
                'grid-pattern-dark': "linear-gradient(to right, #2d3748 1px, transparent 1px), linear-gradient(to bottom, #2d3748 1px, transparent 1px)",
            },
            animation: {
                marquee: 'marquee 25s linear infinite',
                float: 'float 6s ease-in-out infinite',
                'bounce-slow': 'bounce-slow 4s ease-in-out infinite',
            },
            keyframes: {
                marquee: {
                    '0%': { transform: 'translateX(0%)' },
                    '100%': { transform: 'translateX(-100%)' },
                },
                float: {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-20px)' },
                },
                'bounce-slow': {
                    '0%, 100%': { transform: 'translateY(0px)' },
                    '50%': { transform: 'translateY(-10px)' },
                }
            }
        },
    },
    plugins: [],
}

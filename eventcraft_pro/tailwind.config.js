module.exports = {
  content: ["./pages/*.{html,js}", "./index.html", "./js/*.js"],
  theme: {
    extend: {
      colors: {
        // Primary Colors - Deep navy for trust and professional authority
        primary: {
          DEFAULT: "#1a365d", // primary-500
          50: "#e6f3ff", // primary-50
          100: "#b3d9ff", // primary-100
          200: "#80bfff", // primary-200
          300: "#4da6ff", // primary-300
          400: "#1a8cff", // primary-400
          500: "#1a365d", // primary-500
          600: "#153052", // primary-600
          700: "#102947", // primary-700
          800: "#0b223c", // primary-800
          900: "#061b31", // primary-900
        },
        // Secondary Colors - Charcoal for sophisticated content hierarchy
        secondary: {
          DEFAULT: "#2d3748", // gray-700
          50: "#f7fafc", // gray-50
          100: "#edf2f7", // gray-100
          200: "#e2e8f0", // gray-200
          300: "#cbd5e0", // gray-300
          400: "#a0aec0", // gray-400
          500: "#718096", // gray-500
          600: "#4a5568", // gray-600
          700: "#2d3748", // gray-700
          800: "#1a202c", // gray-800
          900: "#171923", // gray-900
        },
        // Accent Colors - Warm gold for celebration and premium positioning
        accent: {
          DEFAULT: "#d69e2e", // yellow-600
          50: "#fef5e7", // yellow-50
          100: "#fdecc8", // yellow-100
          200: "#fbd38d", // yellow-200
          300: "#f6ad55", // yellow-300
          400: "#ed8936", // yellow-400
          500: "#d69e2e", // yellow-500
          600: "#b7791f", // yellow-600
          700: "#975a16", // yellow-700
          800: "#744210", // yellow-800
          900: "#5f370e", // yellow-900
        },
        // Background Colors
        background: "#fafafa", // gray-50 - Soft white for clean content canvas
        surface: "#ffffff", // white - Pure white for card elements and forms
        
        // Text Colors
        text: {
          primary: "#2d3748", // gray-700 - Charcoal for comfortable extended reading
          secondary: "#718096", // gray-500 - Medium gray for supporting information
        },
        
        // Status Colors
        success: {
          DEFAULT: "#38a169", // green-600
          50: "#f0fff4", // green-50
          100: "#c6f6d5", // green-100
          200: "#9ae6b4", // green-200
          300: "#68d391", // green-300
          400: "#48bb78", // green-400
          500: "#38a169", // green-500
          600: "#2f855a", // green-600
          700: "#276749", // green-700
          800: "#22543d", // green-800
          900: "#1c4532", // green-900
        },
        warning: "#d69e2e", // yellow-600 - Gold for attention without alarm
        error: {
          DEFAULT: "#e53e3e", // red-500
          50: "#fed7d7", // red-100
          100: "#feb2b2", // red-200
          200: "#fc8181", // red-300
          300: "#f56565", // red-400
          400: "#e53e3e", // red-500
          500: "#c53030", // red-600
          600: "#9b2c2c", // red-700
          700: "#742a2a", // red-800
          800: "#63171b", // red-900
          900: "#521b1b", // red-900
        },
        
        // Border Colors
        border: "#e2e8f0", // gray-200
        "border-light": "#f7fafc", // gray-50
      },
      fontFamily: {
        // Headlines - Playfair Display for elegant serif
        serif: ['Playfair Display', 'serif'],
        playfair: ['Playfair Display', 'serif'],
        
        // Body - Inter for clean sans-serif
        sans: ['Inter', 'sans-serif'],
        inter: ['Inter', 'sans-serif'],
        
        // Accents - Dancing Script for handwritten touches
        script: ['Dancing Script', 'cursive'],
        dancing: ['Dancing Script', 'cursive'],
      },
      fontSize: {
        // Typography scale optimized for editorial luxury
        'xs': ['0.75rem', { lineHeight: '1rem' }],
        'sm': ['0.875rem', { lineHeight: '1.25rem' }],
        'base': ['1rem', { lineHeight: '1.6rem' }],
        'lg': ['1.125rem', { lineHeight: '1.75rem' }],
        'xl': ['1.25rem', { lineHeight: '1.75rem' }],
        '2xl': ['1.5rem', { lineHeight: '2rem' }],
        '3xl': ['1.875rem', { lineHeight: '2.25rem' }],
        '4xl': ['2.25rem', { lineHeight: '2.5rem' }],
        '5xl': ['3rem', { lineHeight: '1.2' }],
        '6xl': ['3.75rem', { lineHeight: '1.2' }],
        '7xl': ['4.5rem', { lineHeight: '1.2' }],
        '8xl': ['6rem', { lineHeight: '1.2' }],
        '9xl': ['8rem', { lineHeight: '1.2' }],
      },
      boxShadow: {
        // Subtle depth for interactive elements and content cards
        'subtle': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        // Deep shadows for modal dialogs and primary CTAs
        'deep': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
        // Custom shadows for specific use cases
        'card': '0 4px 6px -1px rgba(0, 0, 0, 0.1)',
        'card-hover': '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
      },
      animation: {
        // Purposeful micro-interactions
        'fade-in': 'fadeIn 400ms ease-in-out',
        'slide-up': 'slideUp 400ms ease-in-out',
        'hover-lift': 'hoverLift 300ms ease-out',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0', transform: 'translateY(10px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        hoverLift: {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-2px)' },
        },
      },
      spacing: {
        // Additional spacing for generous whitespace
        '18': '4.5rem',
        '88': '22rem',
        '128': '32rem',
      },
      borderRadius: {
        // Consistent border radius system
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      },
      transitionDuration: {
        // Custom transition durations
        '300': '300ms',
        '400': '400ms',
      },
      transitionTimingFunction: {
        // Custom easing functions
        'ease-out': 'cubic-bezier(0, 0, 0.2, 1)',
        'ease-in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
      },
    },
  },
  plugins: [],
}
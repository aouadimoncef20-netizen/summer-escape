/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  darkMode: ['class', '[data-theme="dark"]'],
  theme: {
    extend: {
      colors: {
        bg: 'var(--bg)',
        surface: 'var(--surface)',
        'surface-low': 'var(--surface-low)',
        primary: {
          DEFAULT: 'var(--primary)',
          dark: 'var(--primary-dark)',
          container: 'var(--primary-container)',
        },
        'on-primary': 'var(--on-primary)',
        secondary: {
          DEFAULT: 'var(--secondary)',
          dark: 'var(--secondary-dark)',
          container: 'var(--secondary-container)',
        },
        tertiary: {
          DEFAULT: 'var(--tertiary)',
          dark: 'var(--tertiary-dark)',
          container: 'var(--tertiary-container)',
        },
        gold: 'var(--gold)',
        text: {
          DEFAULT: 'var(--text)',
          variant: 'var(--text-variant)',
        },
        outline: {
          DEFAULT: 'var(--outline)',
          variant: 'var(--outline-variant)',
        },
        error: 'var(--error)',
        success: 'var(--success)',
        warning: 'var(--warning)',
        'sunset-orange': '#ffb347',
        inverse: 'var(--inverse-surface, #2d3038)',
      },
      fontFamily: {
        display: ['Montserrat', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
      },
      transitionDuration: {
        fast: 'var(--dur-fast)',
        base: 'var(--dur-med)',
        slow: 'var(--dur-slow)',
        enter: 'var(--dur-enter)',
      },
      borderRadius: {
        sm: '8px',
        md: '16px',
        lg: '24px',
        xl: '32px',
        full: '9999px',
      },
      boxShadow: {
        sm: '0 2px 8px rgba(31, 45, 61, 0.06)',
        DEFAULT: '0 4px 16px rgba(31, 45, 61, 0.04)',
        md: '0 8px 24px rgba(31, 45, 61, 0.06)',
        lg: '0 20px 40px rgba(31, 45, 61, 0.08)',
        xl: '0 25px 50px rgba(31, 45, 61, 0.12)',
      },
      maxWidth: {
        container: 'clamp(1280px, 92vw, 1720px)',
      },
      zIndex: {
        base: '0',
        above: '10',
        nav: '100',
        overlay: '500',
        modal: '1000',
        toast: '2000',
      },
      keyframes: {
        fadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        slideUp: {
          from: { transform: 'translateY(40px)', opacity: '0' },
          to: { transform: 'translateY(0)', opacity: '1' },
        },
        modalIn: {
          from: { transform: 'scale(0.95) translateY(16px)', opacity: '0' },
          to: { transform: 'scale(1) translateY(0)', opacity: '1' },
        },
        pageIn: {
          from: { opacity: '0', transform: 'translateY(14px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        menuIn: {
          from: { opacity: '0', transform: 'translateY(-12px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        marqueeScroll: {
          from: { transform: 'translateX(0)' },
          to: { transform: 'translateX(-50%)' },
        },
        loaderSpin: {
          to: { transform: 'rotate(360deg)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-12px)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(43, 127, 255, 0.15)' },
          '50%': { boxShadow: '0 0 40px rgba(43, 127, 255, 0.3)' },
        },
        gradientShift: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        gradientBorder: {
          '0%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
          '100%': { backgroundPosition: '0% 50%' },
        },
        bodyFadeIn: {
          from: { opacity: '0' },
          to: { opacity: '1' },
        },
        sectionEnter: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        staggerIn: {
          to: { opacity: '1', transform: 'translateY(0)' },
        },
        toastIn: {
          from: { opacity: '0', transform: 'translateY(20px) scale(0.95)' },
          to: { opacity: '1', transform: 'translateY(0) scale(1)' },
        },
        toastOut: {
          from: { opacity: '1', transform: 'translateY(0) scale(1)' },
          to: { opacity: '0', transform: 'translateY(-10px) scale(0.95)' },
        },
        focusGlow: {
          from: { boxShadow: '0 0 0 0 rgba(43, 127, 255, 0.4)' },
          to: { boxShadow: '0 0 0 4px rgba(43, 127, 255, 0.15)' },
        },
        scrollBounce: {
          '0%, 100%': { opacity: '1', transform: 'translateX(-50%) translateY(0)' },
          '50%': { opacity: '0.3', transform: 'translateX(-50%) translateY(8px)' },
        },
        checkDraw: {
          from: { strokeDashoffset: '50' },
          to: { strokeDashoffset: '0' },
        },
        journeyDashV: {
          to: { backgroundPosition: '0 44px' },
        },
        journeyDashH: {
          to: { backgroundPosition: '44px 0' },
        },
        journeyFloat: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-6px)' },
        },
        journeySpin: {
          to: { transform: 'rotate(360deg)' },
        },
        journeyFly: {
          '0%': { left: '0', opacity: '0' },
          '6%': { opacity: '1' },
          '94%': { opacity: '1' },
          '100%': { left: 'calc(100% - 28px)', opacity: '0' },
        },
      },
      animation: {
        'fade-in': 'fadeIn 0.25s ease',
        'slide-up': 'slideUp 0.3s ease',
        'modal-in': 'modalIn 0.3s ease',
        'page-in': 'pageIn 700ms cubic-bezier(0.16, 1, 0.3, 1) both',
        'menu-in': 'menuIn 0.25s ease',
        marquee: 'marqueeScroll 36s linear infinite',
        'loader-spin': 'loaderSpin 0.8s linear infinite',
        float: 'float 4s ease-in-out infinite',
        'glow-pulse': 'glowPulse 3s ease-in-out infinite',
        'gradient-shift': 'gradientShift 4s ease infinite',
        'gradient-border': 'gradientBorder 4s ease infinite',
        'body-fade': 'bodyFadeIn 0.6s ease both',
        'section-enter': 'sectionEnter 0.8s cubic-bezier(0.22, 1, 0.36, 1) both',
        'toast-in': 'toastIn 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        'toast-out': 'toastOut 0.4s cubic-bezier(0.22, 1, 0.36, 1)',
        'focus-glow': 'focusGlow 0.3s ease forwards',
        'journey-dash-v': 'journeyDashV 1.2s linear infinite',
        'journey-dash-h': 'journeyDashH 1.2s linear infinite',
        'journey-float': 'journeyFloat 3.4s ease-in-out infinite',
        'journey-spin': 'journeySpin 10s linear infinite',
        'journey-fly': 'journeyFly 7s linear infinite',
        'check-draw': 'checkDraw 0.6s ease forwards 0.2s',
        'scroll-bounce': 'scrollBounce 2s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};

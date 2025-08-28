import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        card: {
          DEFAULT: "var(--card)",
          foreground: "var(--card-foreground)",
        },
        popover: {
          DEFAULT: "var(--popover)",
          foreground: "var(--popover-foreground)",
        },
        primary: {
          DEFAULT: "var(--primary)",
          foreground: "var(--primary-foreground)",
        },
        secondary: {
          DEFAULT: "var(--secondary)",
          foreground: "var(--secondary-foreground)",
        },
        muted: {
          DEFAULT: "var(--muted)",
          foreground: "var(--muted-foreground)",
        },
        accent: {
          DEFAULT: "var(--accent)",
          foreground: "var(--accent-foreground)",
        },
        destructive: {
          DEFAULT: "var(--destructive)",
          foreground: "var(--destructive-foreground)",
        },
        border: "var(--border)",
        input: "var(--input)",
        ring: "var(--ring)",
        chart: {
          "1": "var(--chart-1)",
          "2": "var(--chart-2)",
          "3": "var(--chart-3)",
          "4": "var(--chart-4)",
          "5": "var(--chart-5)",
        },
        sidebar: {
          DEFAULT: "var(--sidebar-background)",
          foreground: "var(--sidebar-foreground)",
          primary: "var(--sidebar-primary)",
          "primary-foreground": "var(--sidebar-primary-foreground)",
          accent: "var(--sidebar-accent)",
          "accent-foreground": "var(--sidebar-accent-foreground)",
          border: "var(--sidebar-border)",
          ring: "var(--sidebar-ring)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "Inter", "system-ui", "sans-serif"],
        serif: ["var(--font-serif)", "Georgia", "serif"],
        mono: ["var(--font-mono)", "Menlo", "monospace"],
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
        "fade-in": {
          "0%": {
            opacity: "0",
            transform: "translateY(10px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
        "slide-in": {
          "0%": {
            transform: "translateX(-100%)",
          },
          "100%": {
            transform: "translateX(0)",
          },
        },
        "pulse-green": {
          "0%, 100%": {
            backgroundColor: "hsl(158, 64%, 52%)",
            opacity: "1",
          },
          "50%": {
            backgroundColor: "hsl(158, 64%, 62%)",
            opacity: "0.8",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.3s ease-out",
        "slide-in": "slide-in 0.3s ease-out",
        "pulse-green": "pulse-green 2s ease-in-out infinite",
      },
      spacing: {
        "18": "4.5rem",
        "88": "22rem",
      },
      minHeight: {
        "screen-mobile": "100dvh",
      },
      maxWidth: {
        "8xl": "88rem",
      },
      screens: {
        "xs": "475px",
      },
      boxShadow: {
        "card": "0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)",
        "card-hover": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)",
      },
      zIndex: {
        "100": "100",
      },
    },
  },
  plugins: [
    require("tailwindcss-animate"), 
    require("@tailwindcss/typography"),
    // Custom plugin for restaurant-specific utilities
    function({ addUtilities }: any) {
      const newUtilities = {
        '.status-badge-available': {
          '@apply bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200': {},
        },
        '.status-badge-occupied': {
          '@apply bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200': {},
        },
        '.status-badge-reserved': {
          '@apply bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200': {},
        },
        '.status-badge-low-stock': {
          '@apply bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200': {},
        },
        '.status-badge-out-stock': {
          '@apply bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200': {},
        },
        '.status-badge-in-stock': {
          '@apply bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200': {},
        },
        '.restaurant-card': {
          '@apply bg-card border border-border rounded-lg p-6 shadow-card hover:shadow-card-hover transition-shadow': {},
        },
        '.restaurant-stat-card': {
          '@apply bg-card border border-border rounded-lg p-4': {},
        },
      }
      addUtilities(newUtilities)
    }
  ],
} satisfies Config;

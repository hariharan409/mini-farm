/** @type {import('tailwindcss').Config} */
import plugin from "tailwindcss/plugin";

export const content = ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"];
export const mode = "jit";

export const theme = {
  extend: {
    /* -----------------------------------
     * COLOR SYSTEM (LINKED TO TOKENS.CSS)
     * ----------------------------------- */
    colors: {
      /* Semantic Colors (Directly from design tokens) */
      border: "hsl(var(--border))",
      background: "hsl(var(--background))",
      foreground: "hsl(var(--foreground))",

      card: "hsl(var(--card))",
      "card-foreground": "hsl(var(--card-foreground))",

      popover: "hsl(var(--popover))",
      "popover-foreground": "hsl(var(--popover-foreground))",

      primary: "hsl(var(--primary))",
      "primary-foreground": "hsl(var(--primary-foreground))",

      secondary: "hsl(var(--secondary))",
      "secondary-foreground": "hsl(var(--secondary-foreground))",

      muted: "hsl(var(--muted))",
      "muted-foreground": "hsl(var(--muted-foreground))",

      accent: "hsl(var(--accent))",
      "accent-foreground": "hsl(var(--accent-foreground))",

      destructive: "hsl(var(--destructive))",
      "destructive-foreground": "hsl(var(--destructive-foreground))",

      input: "hsl(var(--input))",
      ring: "hsl(var(--ring))",

      /* -----------------------------------
       * BRAND SCALE (SYNCED WITH TOKENS.CSS)
       * ----------------------------------- */
      brand: {
        50: "hsl(var(--brand-50))",
        100: "hsl(var(--brand-100))",
        200: "hsl(var(--brand-200))",
        300: "hsl(var(--brand-300))",
        400: "hsl(var(--brand-400))",
        500: "hsl(var(--brand-500))",
        600: "hsl(var(--brand-600))",
        700: "hsl(var(--brand-700))",
        800: "hsl(var(--brand-800))",
        900: "hsl(var(--brand-900))",
      },

      /* Sidebar utilities */
      sidebar: {
        "nav-bg": "hsl(var(--background))",
        "nav-bg-hover": "rgba(240, 253, 244, 0.8)", // subtle soft green
      },

      /* Main background (legacy safe alias) */
      "main-bg": "hsl(var(--background))",
    },

    /* -----------------------------------
     * GRADIENTS
     * ----------------------------------- */
    backgroundImage: {
      "primary-gradient":
        "linear-gradient(135deg, hsl(var(--brand-500)), hsl(var(--brand-600)), hsl(var(--brand-800)))",

      "soft-green":
        "linear-gradient(to bottom right, hsl(var(--brand-50)), hsl(var(--brand-100)))",
    },

    /* -----------------------------------
     * ANIMATIONS
     * ----------------------------------- */
    animation: {
      fadeInOut: "fadeInOut 3s ease-in-out infinite",
      softPulse: "softPulse 2.5s ease-in-out infinite",
    },

    keyframes: {
      fadeInOut: {
        "0%": { opacity: "0" },
        "50%": { opacity: "1" },
        "100%": { opacity: "0" },
      },
      softPulse: {
        "0%, 100%": { opacity: 0.7 },
        "50%": { opacity: 1 },
      },
    },

    /* -----------------------------------
     * RADII / SHADOWS / SIZES
     * ----------------------------------- */
    borderRadius: {
      soft: "8px",
      medium: "14px",
      large: "22px",
    },

    boxShadow: {
      soft: "0 2px 6px rgba(0,0,0,0.04)",
      medium: "0 4px 12px rgba(0,0,0,0.08)",
      strong: "0 8px 24px rgba(0,0,0,0.12)",
      greenGlow: "0 0 18px hsl(var(--brand-500) / 0.45)",
    },

    height: {
      header: "48px",
      main: "100%",
    },

    /* -----------------------------------
     * RESPONSIVE BREAKPOINTS
     * ----------------------------------- */
    screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },
  },
};

export const plugins = [
  plugin(function ({ addUtilities }) {
    addUtilities(
      {
        ".readonly": {
          "@apply bg-muted text-muted-foreground cursor-not-allowed opacity-80":
            {},
        },
        ".readonly:focus": {
          "@apply ring-0 outline-none": {},
        },

        ".scroll-smooth": {
          scrollBehavior: "smooth",
        },
      },
      ["responsive", "hover", "focus"]
    );
  }),
];

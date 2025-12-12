/** @type {import('tailwindcss').Config} */
import plugin from "tailwindcss/plugin";

export const content = ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"];
export const mode = "jit";

export const theme = {
  extend: {
    /* -----------------------------------
     * SEMANTIC COLORS (FROM TOKENS)
     * ----------------------------------- */
    colors: {
      background: "hsl(var(--background))",
      foreground: "hsl(var(--foreground))",

      card: "var(--card)",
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

      border: "hsl(var(--border))",
      input: "hsl(var(--input))",
      ring: "hsl(var(--ring))",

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
    },

    /* -----------------------------------
     * GRADIENTS (FROM TOKEN VARIABLES)
     * ----------------------------------- */
    backgroundImage: {
      "soft-green": "var(--gradient-soft-green)",
      "strong-green": "var(--gradient-strong-green)",
      "card-gradient": "var(--gradient-soft-green)",
    },

    height: {
      header: "48px",
      main: "100%",
    },

    borderRadius: {
      soft: "8px",
      medium: "14px",
      large: "22px",
    },

    boxShadow: {
      soft: "0 2px 6px rgba(0,0,0,0.04)",
      medium: "0 4px 12px rgba(0,0,0,0.08)",
      strong: "0 8px 24px rgba(0,0,0,0.12)",
      greenGlow: "0 0 18px rgba(34, 197, 94, 0.45)",
    },

    screens: {
      xs: "480px",
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px",
      "2xl": "1536px",
    },

    keyframes: {
      zoomSlow: {
        "0%": { transform: "scale(1)" },
        "100%": { transform: "scale(1.15)" }
      },
      fadeUp: {
        "0%": { opacity: 0, transform: "translateY(40px)" },
        "100%": { opacity: 1, transform: "translateY(0)" }
      }
    },
    animation: {
      zoomSlow: "zoomSlow 20s ease-out infinite alternate",
      fadeUp: "fadeUp 1s ease-out forwards"
    }
  },
};

export const plugins = [
  plugin(({ addUtilities }) => {
    addUtilities(
      {
        ".readonly": {
          "@apply bg-muted text-muted-foreground cursor-not-allowed opacity-80": {},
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


import { createSystem, defineConfig, defaultConfig } from "@chakra-ui/react";

const config = defineConfig({
  globalCss: {
    ":root": {
      "--bg-body": "#f5f0e1",      
      "--bg-card": "#fff8e7",      

      "--primary": "#d2b48c",      
      "--secondary": "#c19a6b",    

      "--text-light": "#000000",    
      "--text-muted": "#333333",    

      "--border": "rgba(0,0,0,0.08)", 
      "--glow": "0 0 12px rgba(210,180,140,0.35)", 
    },
    body: {
      bg: "var(--bg-body)",
      color: "var(--text-light)",
    },
  },

  theme: {
    tokens: {
      colors: {
        brand: {
          bg: { value: "var(--bg-body)" },
          card: { value: "var(--bg-card)" },
          primary: { value: "var(--primary)" },
          secondary: { value: "var(--secondary)" },

          text: {
            light: { value: "var(--text-light)" },
            muted: { value: "var(--text-muted)" },
          },

          border: { value: "var(--border)" },
        },
      },

      shadows: {
        glow: { value: "var(--glow)" },
      },
    },

    recipes: {
      heading: {
        base: {
          color: "brand.text.light",
          fontWeight: "700",
        },
      },

      text: {
        base: {
          color: "brand.text.muted",
        },
      },

      card: {
        base: {
          bg: "brand.card",
          borderRadius: "xl",
          border: "1px solid var(--border)",
        },
      },

      button: {
        base: {
          borderRadius: "lg",
        },
        variants: {
          solid: {
            bg: "brand.primary",
            color: "brand.text.light", // black text
            _hover: { bg: "var(--secondary)" },
          },
          outline: {
            border: "1px solid var(--primary)",
            color: "brand.primary",
            _hover: {
              bg: "rgba(210,180,140,0.1)", 
            },
          },
        },
      },
    },
  },
});

export const system = createSystem(defaultConfig, config);

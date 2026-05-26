import {
  createCerberusConfig,
  createCerberusPreset,
} from "@cerberus/panda-preset";
import {
  presetAcheronTheme,
  getThemeName as getAcheronThemeName,
} from "@cerberus/preset-acheron-theme";
import {
  presetElysiumTheme,
  getThemeName as getElysiumThemeName,
} from "@cerberus/preset-elysium-theme";

export default createCerberusConfig({
  clean: true,
  minify: process.env.NODE_ENV === "production",

  include: [
    "./node_modules/@cerberus-design/react/**/*.{ts,tsx,js,jsx}",
    "./src/app/**/*.{ts,tsx}",
  ],
  exclude: [],

  presets: [
    createCerberusPreset({
      sansFont: "var(--font-ibm-plex-serif)",
      displayFont: "var(--font-ibm-plex-serif)",
      monoFont: "var(--font-ibm-plex-mono)",
    }),
    presetAcheronTheme,
    presetElysiumTheme,
  ],

  staticCss: {
    themes: ["cerberus", getAcheronThemeName(), getElysiumThemeName()],
  },

  theme: {
    extend: {
      recipes: {
        button: {
          defaultVariants: {
            shape: "default",
          },
        },
      },
      tokens: {
        fonts: {
          uncial: { value: "var(--font-uncial-antiqua), display" },
          ibmSans: { value: "var(--font-ibm-plex-sans), sans-serif" },
          ibmSerif: { value: "var(--font-ibm-plex-serif), serif" },
          ibmMono: { value: "var(--font-ibm-plex-mono), mono" },
        },
      },
    },
  },
});

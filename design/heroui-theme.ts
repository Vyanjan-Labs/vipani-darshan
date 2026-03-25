import type { HeroUIPluginConfig } from "@heroui/theme";
import { FOCUS_COLOR, PRIMARY_SCALE } from "./colors";

/**
 * HeroUI plugin config — theme is defined here once.
 */
export const herouiThemeConfig: HeroUIPluginConfig = {
  defaultTheme: "light",
  defaultExtendTheme: "light",
  layout: {
    radius: {
      small: "0.375rem",
      medium: "0.5rem",
      large: "1rem",
    },
  },
  themes: {
    light: {
      colors: {
        primary: { ...PRIMARY_SCALE },
        focus: FOCUS_COLOR,
      },
    },
  },
};

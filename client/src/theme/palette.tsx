// Extend the MUI theme to include custom palette keys used in this app
declare module "@mui/material/styles" {
  interface PaletteColor {
    extralight?: string;
  }

  // Add custom fields on the root palette
  interface Palette {
    link: {
      hovered: string;
      normal: string;
      visited: string;
    };
    inactiveButton: {
      light: string;
      main: string;
      dark: string;
      contrastText: string;
    };
    mealProgram: {
      main: string;
      contrastText: string;
    };
    foodPantry: {
      main: string;
    };
    headingText: {
      main: string;
    };
    bodyText: {
      main: string;
    };
    confirmed: {
      main: string;
    };
    tooltip: {
      hover: string;
    };
    filterButtons: {
      border: {
        selected: string;
        notSelected: string;
      };
      backgroundColor: string;
      bodyText: string;
      hoverColor: string;
      hoverSelectedColor: string;
    };
  }

  // Extend common colors (palette.common) with app-specific keys
  interface CommonColors {
    gray: string;
    disabled: string;
    darkGray: string;
  }
}

declare module "@mui/material/Button" {
  interface ButtonPropsVariantOverrides {
    gray: true;
    recenter: true;
  }
}

declare module "@mui/material/Chip" {
  interface ChipPropsColorOverrides {
    inactiveButton: true;
    mealProgram: true;
  }
}

export const white = "#FFFFFF";
export const gray = "#545454";
export const secondary = "#E57109";
export const hover = "#4C99E5";
export const success = "#008000";
export const error = "#CC3333";
export const confirmed = "#008000";
export const headingText = "#1B1B1B";
export const bodyText = "#313233";
export const inactiveButton = "#949494";
export const linkNormal = "#1976D2";
export const linkVisited = "#551A8B";
export const linkHovered = "#004BA0";
export const darkGray = "#4D4D4D";
export const disabledText = "#999999";
export const tooltipHover = "rgba(51, 102, 153, 0.2)";
export const linkText = "#1976D2";
export const linkOnDarkBackground = "#2B63D9";

//Icon and List Colors
export const foodPantry = "#0A7572";
export const mealProgram = "#EF7F4F";
export const closed = "#545454";

export const palette = {
  contrastThreshold: 4.5,
  common: {
    black: bodyText,
    gray: gray,
    white: white,
    disabled: "#A0A0A0",
    darkGray: darkGray,
  },
  primary: {
    extralight: "#CBE3F1",
    light: "#6098CD",
    main: "#336699",
    dark: "#264A79",
    contrastText: white,
  },
  secondary: {
    main: secondary,
  },
  success: {
    main: success,
    contrastText: "#FFFFFF",
  },
  error: {
    main: error,
    contrastText: "#FFFFFF",
  },
  link: {
    hovered: linkHovered,
    normal: linkNormal,
    visited: linkVisited,
    darkBackground: linkOnDarkBackground,
  },
  inactiveButton: {
    light: "#D0D0D0",
    main: inactiveButton,
    dark: "#909090",
    contrastText: "#FFFFFF",
  },
  mealProgram: {
    main: mealProgram,
    contrastText: "#FFFFFF",
  },
  foodPantry: {
    main: foodPantry,
  },
  headingText: {
    main: headingText,
  },
  bodyText: {
    main: bodyText,
  },
  confirmed: {
    main: confirmed,
  },
  tooltip: {
    hover: tooltipHover,
  },
  filterButtons: {
    border: {
      selected: "1px solid #336699",
      notSelected: "1px solid transparent",
    },
    backgroundColor: "#E6F0FF",
    bodyText: "#313233",
    hoverColor: "#f0f0f0",
    hoverSelectedColor: "#D9E3F2",
  },
};

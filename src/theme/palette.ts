import { type Palette, type PaletteOptions } from "@mui/material/styles";

interface CustomPaletteOptions extends PaletteOptions {
  blue: {
    200: string;
    300: string;
    400: string;
    500: string;
    placeholder: string;
  };
  primary: {
    light: string;
    main: string;
    dark: string;
    superDark: string;
    darkActive: string;
    mainAlt: string;
    contrastText: string;
    superLight: string;
    green: string;
  };
  secondary: {
    light: string;
    main: string;
    dark: string;
    superDark: string;
    darkActive: string;
    contrastText: string;
    superLight: string;
  };
  gray: {
    300: string;
    600: string;
  };
}

export interface CustomPalette extends Palette {
  blue: {
    200: string;
    300: string;
    400: string;
    500: string;
    placeholder: string;
  };
  primary: {
    light: string;
    main: string;
    dark: string;
    superDark: string;
    darkActive: string;
    mainAlt: string;
    contrastText: string;
    superLight: string;
  };
  secondary: {
    light: string;
    main: string;
    dark: string;
    superDark: string;
    darkActive: string;
    contrastText: string;
    superLigth: string;
  };
  gray: {
    300: string;
    600: string;
  };
}

const palette: CustomPaletteOptions = {
  primary: {
    superLight: "#FFF3E0", // laranja super claro
    light: "#FFB74D", // laranja claro
    main: "#fe8008", // laranja principal
    dark: "#EF6C00", // laranja escuro
    superDark: "#E65100", // laranja super escuro
    darkActive: "#F57C00", // laranja ativo
    mainAlt: "#FFB74D", // laranja alternativo
    contrastText: "#FFFFFF",
    green: "#4CAF50"
  },
  secondary: {
    superLight: "#D1E7F0", // azul claro
    main: "#1588BE", // azul principal
    dark: "#0F6B9A", // azul escuro
    superDark: "#0A4F7A", // azul super escuro
    darkActive: "#4A90C7", // azul ativo
    contrastText: "#FFFFFF",
    light: "#7FB3D5",
  },
  background: {
    default: "#f5f5f5",
    paper: "#ffffff",
  },
  blue: {
    200: "#D1E7F0",
    300: "#A3D4E8",
    400: "#7FB3D5",
    500: "#1588BE",
    placeholder: "#4A90C7",
  },
  gray: {
    "300": "#E6EDF7",
    "600": "#7A91AF",
  },
};

export default palette;

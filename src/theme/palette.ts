import { type Palette, type PaletteOptions } from "@mui/material/styles";

interface CustomPaletteOptions extends PaletteOptions {
  blue: {
    50?: string;
    100?: string;
    200?: string;
    300?: string;
    400?: string;
    500?: string;
    600?: string;
    700?: string;
    800?: string;
    900?: string;
    placeholder: string;
  };
  primary: {
    light: string;
    main: string;
    dark: string;
    darkActive: string;
    contrastText: string;
    superDark: string;
  };
  gray: {
    300: string;
    600: string;
  };
}

export interface CustomPalette extends Palette {
  blue: {
    50?: string;
    100?: string;
    200?: string;
    300?: string;
    400?: string;
    500?: string;
    600?: string;
    700?: string;
    800?: string;
    900?: string;
    placeholder: string;
  };
  primary: {
    light: string;
    main: string;
    dark: string;
    darkActive: string;
    contrastText: string;
    superDark: string;
  };
  gray: {
    300: string;
    600: string;
  };
}

const palette: CustomPaletteOptions = {
  primary: {
    light: "#7FB3D5",
    //main: "#1588BE",
    /* main: "#63B934", */
    main: "#fe8008",
    dark: "#0F6B9A",
    superDark: "#0A4F7A",
    darkActive: "#0F6B9A",
    contrastText: "#FFFFFF",
  },
  secondary: {
    main: "#63B934",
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

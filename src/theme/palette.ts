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
    light: "#64B5F6",
    main: "#004AAD",
    dark: "#003882",
    superDark: "#001E47",
    darkActive: "#00214E",
    contrastText: "#FFFFFF",
  },
  secondary: {
    main: "#dc004e",
  },
  background: {
    default: "#f5f5f5",
    paper: "#ffffff",
  },
  blue: {
    200: "#E6EDF7",
    300: "#D9E4F3",
    400: "#B0C7E6",
    500: "#004AAD",
    placeholder: "#567BAD", // Placeholder color
  },
  gray: {
    "300": "#E6EDF7",
    "600": "#7A91AF",
  },
};

export default palette;

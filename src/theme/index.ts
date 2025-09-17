import { createTheme } from "@mui/material/styles";
import palette from "./palette";

const theme = createTheme({
  palette,
  components: {
    MuiPopover: {
      defaultProps: {
        disablePortal: false,
        keepMounted: false,
      },
    },
    MuiMenu: {
      defaultProps: {
        disablePortal: false,
        keepMounted: false,
      },
      styleOverrides: {
        paper: {
          maxWidth: "calc(100vw - 16px)",
          maxHeight: "calc(100vh - 32px)",
        },
      },
    },
  },
});

export default theme;

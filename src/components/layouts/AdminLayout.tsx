import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { AdminRoutes } from "../../router/adminRoutes";
import { useAppDispatch, useAppSelector } from "../../stores";
import { logout } from "../../stores/admin/adminSlice";
import {
  AppBar,
  Box,
  Button,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  Container,
} from "@mui/material";
import type { CustomPalette } from "../../theme/palette";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { admin } = useAppSelector((state) => state.admin);

  const handleLogout = () => {
    dispatch(logout());
    navigate(AdminRoutes.LOGIN);
  };

  const drawerWidth = 240;

  const menuItems = [
    { text: "Dashboard", path: AdminRoutes.DASHBOARD },
    { text: "Gerenciar Usuários", path: AdminRoutes.USER_MANAGEMENT },
    { text: "Moderar Denúncias", path: AdminRoutes.COMPLAINT_MODERATION },
  ];

  return (
    <Box sx={{ display: "flex" }}>
      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - ${drawerWidth}px)`,
          ml: `${drawerWidth}px`,
          bgcolor: (theme) => (theme.palette as CustomPalette).primary.main,
        }}
      >
        <Toolbar>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            Painel Administrativo
          </Typography>
          <Typography variant="body2" sx={{ mr: 2 }}>
            {admin?.email}
          </Typography>
          <Button
            color="inherit"
            onClick={handleLogout}
            sx={{
              bgcolor: "rgba(255,255,255,0.1)",
              "&:hover": {
                bgcolor: "rgba(255,255,255,0.2)",
              },
            }}
          >
            Sair
          </Button>
        </Toolbar>
      </AppBar>

      {/* Sidebar */}
      <Drawer
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: (theme) => (theme.palette as CustomPalette).grey[800],
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <Toolbar>
          <Typography
            variant="h6"
            sx={{
              color: "white",
              fontWeight: "bold",
            }}
          >
            Admin
          </Typography>
        </Toolbar>
        <List>
          {menuItems.map((item) => (
            <ListItem key={item.text} disablePadding>
              <ListItemButton
                component={Link}
                to={item.path}
                sx={{
                  color: "rgba(255,255,255,0.7)",
                  "&:hover": {
                    bgcolor: "rgba(255,255,255,0.1)",
                    color: "white",
                  },
                }}
              >
                <ListItemText primary={item.text} />
              </ListItemButton>
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: (theme) => (theme.palette as CustomPalette).grey[100],
          minHeight: "100vh",
        }}
      >
        <Toolbar />
        <Container maxWidth="xl" sx={{ py: 3 }}>
          {children}
        </Container>
      </Box>
    </Box>
  );
};

export default AdminLayout;

import React from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AdminRoutes } from "../../router/adminRoutes";
import { useAppDispatch, useAppSelector } from "../../stores";
import { logout } from "../../stores/admin/adminSlice";
// import { fetchAdmin } from "../../stores/admin/adminActions";
import {
  AppBar,
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Toolbar,
  Typography,
  Container,
  Divider,
} from "@mui/material";
import {
  Dashboard,
  People,
  Report,
  Logout,
  Work,
} from "@mui/icons-material";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { admin } = useAppSelector((state) => state.admin);

  // TODO: Implementar fetchAdmin quando rota admin/me estiver disponível
  // useEffect(() => {
  //   if (token && !admin) {
  //     dispatch(fetchAdmin());
  //   }
  // }, [token, admin, dispatch]);

  const handleLogout = () => {
    dispatch(logout());
    navigate(AdminRoutes.LOGIN);
  };

  const drawerWidth = 240;

  const menuItems = [
    { text: "Dashboard", path: AdminRoutes.DASHBOARD, icon: Dashboard },
    { text: "Gerenciar Usuários", path: AdminRoutes.USER_MANAGEMENT, icon: People },
    { text: "Moderar Denúncias", path: AdminRoutes.COMPLAINT_MODERATION, icon: Report },
    { text: "Gerenciar Projetos", path: AdminRoutes.PROJECT_MANAGEMENT, icon: Work },
  ];

  return (
    <Box sx={{ display: "flex" }}>
      {/* AppBar */}
      <AppBar
        position="fixed"
        sx={{
          width: `calc(100% - ${drawerWidth}px)`,
          ml: `${drawerWidth}px`,
          bgcolor: "white",
          color: "text.primary",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          borderBottom: "1px solid #e0e0e0",
        }}
      >
        <Toolbar sx={{ justifyContent: "space-between" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              component="input"
              placeholder="🔍 Pesquisa"
              sx={{
                border: "1px solid #e0e0e0",
                borderRadius: "8px",
                padding: "8px 16px",
                backgroundColor: "#f5f5f5",
                outline: "none",
                fontSize: "14px",
                minWidth: "200px",
              }}
            />
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="body2" color="text.secondary">
              Nome admin
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {admin?.email || "emailadmin@email.com.br"}
            </Typography>
          </Box>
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
            bgcolor: "white",
            borderRight: "1px solid #e0e0e0",
          },
        }}
        variant="permanent"
        anchor="left"
      >
        <Toolbar sx={{ justifyContent: "center", py: 2 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 32,
                height: 32,
                bgcolor: "primary.main",
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography variant="h6" color="white" fontWeight="bold">
                B
              </Typography>
            </Box>
            <Typography variant="h6" color="text.primary" fontWeight="bold">
              Bizora
            </Typography>
          </Box>
        </Toolbar>
        
        <Divider />
        
        <Box sx={{ p: 2 }}>
          <Typography variant="overline" color="text.secondary" sx={{ fontSize: "11px", fontWeight: 600 }}>
            Geral
          </Typography>
        </Box>
        
        <List sx={{ px: 2 }}>
          {menuItems.map((item) => {
            const IconComponent = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <ListItem key={item.text} disablePadding sx={{ mb: 0.5 }}>
                <ListItemButton
                  component={Link}
                  to={item.path}
                  sx={{
                    borderRadius: 1,
                    color: isActive ? "primary.main" : "text.secondary",
                    bgcolor: isActive ? "rgba(254, 128, 8, 0.1)" : "transparent",
                    "&:hover": {
                      bgcolor: isActive ? "rgba(254, 128, 8, 0.15)" : "rgba(0,0,0,0.04)",
                    },
                  }}
                >
                  <ListItemIcon sx={{ color: "inherit", minWidth: 36 }}>
                    <IconComponent fontSize="small" />
                  </ListItemIcon>
                  <ListItemText 
                    primary={item.text} 
                    primaryTypographyProps={{ 
                      fontSize: "14px",
                      fontWeight: isActive ? 600 : 400 
                    }} 
                  />
                </ListItemButton>
              </ListItem>
            );
          })}
        </List>

        <Box sx={{ mt: "auto", p: 2 }}>
          <Divider sx={{ mb: 2 }} />
          <List>
            <ListItem disablePadding>
              <ListItemButton
                onClick={handleLogout}
                sx={{
                  borderRadius: 1,
                  color: "text.secondary",
                  "&:hover": {
                    bgcolor: "rgba(0,0,0,0.04)",
                  },
                }}
              >
                <ListItemIcon sx={{ color: "inherit", minWidth: 36 }}>
                  <Logout fontSize="small" />
                </ListItemIcon>
                <ListItemText 
                  primary="Sair" 
                  primaryTypographyProps={{ fontSize: "14px" }} 
                />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      {/* Main content */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          bgcolor: "#f8f9fa",
          minHeight: "100vh",
        }}
      >
        <Toolbar />
        <Container maxWidth="xl" sx={{ py: 4 }}>
          {children}
        </Container>
      </Box>
    </Box>
  );
};

export default AdminLayout;

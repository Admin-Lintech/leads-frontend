import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { AdminRoutes } from "../router/adminRoutes";
import { useAppDispatch, useAppSelector } from "../stores";
import { logout } from "../stores/admin/adminSlice";
import { fetchUnreadCount } from "../stores/notification/notificationAction";
import AdminNotificationDropdown from "@/components/admin/AdminNotificationDropdown";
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
  IconButton,
  Badge,
} from "@mui/material";
import logo from "@/assets/imgs/logos/new-logo-nobg.png";
import {
  Dashboard,
  People,
  Report,
  Logout,
  Work,
  Notifications,
  Category,
  AttachMoney as Money,
  Settings,
} from "@mui/icons-material";

interface AdminLayoutProps {
  children: React.ReactNode;
}

const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { admin } = useAppSelector((state) => state.admin);
  const { unreadCount } = useAppSelector((state) => state.notifications);

  const [notificationMenuAnchor, setNotificationMenuAnchor] = useState<null | HTMLElement>(null);

  useEffect(() => {
    if (admin) {
      dispatch(fetchUnreadCount());
    }
  }, [admin, dispatch]);

  const handleNotificationMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationMenuAnchor(event.currentTarget);
  };

  const handleNotificationMenuClose = () => {
    setNotificationMenuAnchor(null);
  };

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
    { text: "Freelancer Tipos", path: AdminRoutes.FREELANCER_TYPE_MANAGEMENT, icon: Category },
    { text: "Gerenciar Transações", path: AdminRoutes.TRANSACTIONS_MANAGEMENT, icon: Money },
    { text: "Configurações", path: AdminRoutes.SETTINGS_MANAGEMENT, icon: Settings }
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
        <Toolbar sx={{ justifyContent: "end" }}>
          <Box sx={{ display: "flex", alignItems: "center", marginRight: 4 }}>
            <IconButton
              sx={{ color: "text.primary" }}
              onClick={handleNotificationMenuOpen}
            >
              <Badge badgeContent={unreadCount} color="primary">
                <Notifications />
              </Badge>
            </IconButton>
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
                width: 128,
                height: 'auto',
                borderRadius: 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img 
                src={logo} 
                alt="Logo" 
                style={{ 
                  width: "100%", 
                  height: "100%", 
                  objectFit: "contain" 
                }} 
              />
            </Box>
          </Box>
        </Toolbar>

        <Divider />

        <Box sx={{ p: 2 }}>
          <Typography
            variant="overline"
            color="text.secondary"
            sx={{ fontSize: "11px", fontWeight: 600 }}
          >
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
                      fontWeight: isActive ? 600 : 400,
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
                <ListItemText primary="Sair" primaryTypographyProps={{ fontSize: "14px" }} />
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

      {/* Dropdown de Notificações */}
      <AdminNotificationDropdown
        anchorEl={notificationMenuAnchor}
        open={Boolean(notificationMenuAnchor)}
        onClose={handleNotificationMenuClose}
      />
    </Box>
  );
};

export default AdminLayout;

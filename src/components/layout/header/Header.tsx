import { useNavigate } from "react-router-dom";
import {
  AppBar,
  Toolbar,
  Box,
  IconButton,
  InputBase,
  Button,
  Stack,
  Badge,
  useTheme,
  useMediaQuery,
  Tabs,
  Tab,
  Paper,
  Menu,
  MenuItem,
  ListItemIcon,
  ListItemText,
  Divider,
  Drawer,
  List,
  ListItem,
  ListItemButton,
} from "@mui/material";
import {
  Search,
  Home,
  CreditCard,
  HelpOutline,
  Login,
  People,
  VideoCall,
  Notifications,
  AccountCircle,
  ReportProblem,
  Person,
  Logout,
  Report,
  Assignment,
  Menu as MenuIcon,
} from "@mui/icons-material";
/* import logo from "@/assets/imgs/logos/logo-biozora-full.png"; */
/* import logo from "@/assets/imgs/logos/logo-biozora-nobg.png"; */
import logo from "@/assets/imgs/logos/new-logo-nobg.png";
import { AuthRoutes } from "@/router/authRoutes";
import { useAppDispatch, useAppSelector } from "@/stores";
import { HEADER_TABS } from "@/stores/layout/header";
import { DashboardRoutes } from "@/router/dashboardRoutes";
import { logout } from "@/stores/auth/authSlice";
import { fetchUnreadCount } from "@/stores/notification/notificationAction";
import NotificationDropdown from "./NotificationDropdown";
import { useState, useEffect } from "react";

const Header = () => {
  const { activeTab } = useAppSelector((state) => state.header);
  const { unreadCount } = useAppSelector((state) => state.notifications);
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const user = useAppSelector((state) => state.auth.user);

  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md")); // Voltou para "md"
  const isSmallMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const dispatch = useAppDispatch();

  // Estados para controlar os dropdowns
  const [profileMenuAnchor, setProfileMenuAnchor] = useState<null | HTMLElement>(null);
  const [notificationMenuAnchor, setNotificationMenuAnchor] = useState<null | HTMLElement>(null);
  const [searchValue, setSearchValue] = useState("");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Buscar contagem de notificações não lidas quando usuário está logado
  useEffect(() => {
    if (isAuthenticated) {
      dispatch(fetchUnreadCount());
      // Configurar intervalo para atualizar a contagem periodicamente
      const interval = setInterval(() => {
        dispatch(fetchUnreadCount());
      }, 30 * 1000); // A cada 30 segundos

      return () => clearInterval(interval);
    }
  }, [isAuthenticated, dispatch]);

  // Handlers para o dropdown do perfil
  const handleProfileMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setProfileMenuAnchor(event.currentTarget);
  };

  const handleProfileMenuClose = () => {
    setProfileMenuAnchor(null);
  };

  // Handlers para o dropdown de notificações
  const handleNotificationMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setNotificationMenuAnchor(event.currentTarget);
  };

  const handleNotificationMenuClose = () => {
    setNotificationMenuAnchor(null);
  };

  const handleGoToProfile = () => {
    navigate(DashboardRoutes.PROFILE);
    handleProfileMenuClose();
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate(AuthRoutes.LOGIN);
    handleProfileMenuClose();
  };

  // Handlers para a sidebar
  const handleSidebarToggle = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const handleSidebarClose = () => {
    setSidebarOpen(false);
  };

  // Handler para a busca
  const handleSearchSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (searchValue.trim()) {
      // Navegar para a página de projetos publicados com a busca
      navigate(DashboardRoutes.PUBLISHED_PROJECTS, {
        state: { searchKeywords: searchValue.trim() },
      });
    }
  };

  const handleSearchKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === "Enter") {
      handleSearchSubmit(event);
    }
  };

  return (
    <AppBar
      elevation={0}
      sx={{
        bgcolor: "primary.green",
        borderRadius: 0,
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "space-between",
          py: 1,
          px: { xs: 1, sm: 2, md: 3 },
          gap: { xs: 1, md: 3 },
          boxShadow: "0 2px 5px rgba(0, 74, 173, 0.2)",
        }}
      >
        {/* Menu Button for Mobile */}
        {isMobile && isAuthenticated && (
          <IconButton
            sx={{ color: (theme) => theme.palette.primary.main }}
            onClick={handleSidebarToggle}
          >
            <MenuIcon />
          </IconButton>
        )}

        {/* Center content container */}
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            flex: 1,
            gap: { xs: 1, md: 3 },
          }}
        >
          {/* Logo */}
          <Box
            component="img"
            src={logo}
            alt="Logo"
            sx={{
              width: { xs: "6rem", md: "8rem" },
              height: "auto",
              cursor: "pointer",
            }}
            onClick={() => navigate(DashboardRoutes.DASHBOARD_HOME)}
          />

          {/* Search Container */}
          {!isSmallMobile && (
            <Paper
              component="form"
              onSubmit={handleSearchSubmit}
              sx={{
                display: "flex",
                alignItems: "center",
                width: { xs: "40%", md: "280px" },
                maxWidth: "280px",
                bgcolor: "#d9e4f3",
                border: "1px solid #b0c7e6",
                borderRadius: "7px",
                px: 1,
                py: 0.5,
                mx: 2,
              }}
              elevation={0}
            >
              <IconButton
                type="submit"
                sx={{
                  p: "10px",
                  color: (theme) => theme.palette.primary.main,
                }}
                aria-label="search"
              >
                <Search />
              </IconButton>
              <InputBase
                sx={{
                  ml: 1,
                  flex: 1,
                  color: (theme) => theme.palette.primary.main,
                  fontSize: "0.8rem",
                  "& .MuiInputBase-input::placeholder": {
                    color: "#fe7f086c",
                    fontWeight: 900,
                    opacity: 1,
                  },
                }}
                placeholder="Qual serviço você procura?"
                inputProps={{ "aria-label": "search services" }}
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                onKeyPress={handleSearchKeyPress}
              />
            </Paper>
          )}

          {/* Menu */}
          <Stack direction="row" alignItems="center" spacing={1}>
            {!isAuthenticated ? (
              // Guest Menu
              <>
                {!isMobile && (
                  <>
                    <Button
                      startIcon={<Home />}
                      sx={{
                        color: "#fff",
                        fontWeight: 900,
                        fontSize: { xs: "0.8rem", md: "1rem" },
                        textTransform: "none",
                      }}
                    >
                      Início
                    </Button>
                    <Button
                      startIcon={<CreditCard />}
                      onClick={() => navigate(DashboardRoutes.PUBLISHED_PROJECTS)}
                      sx={{
                        color: "#fff",
                        fontWeight: 900,
                        fontSize: { xs: "0.8rem", md: "1rem" },
                        textTransform: "none",
                      }}
                    >
                      Serviços
                    </Button>
                    <Button
                      startIcon={<HelpOutline />}
                      sx={{
                        color: "#fff",
                        fontWeight: 900,
                        fontSize: { xs: "0.8rem", md: "1rem" },
                        textTransform: "none",
                      }}
                      onClick={() => navigate(DashboardRoutes.HOW_IT_WORKS)}
                    >
                      Como funciona?
                    </Button>
                  </>
                )}
                <Button
                  variant="contained"
                  startIcon={<Login />}
                  onClick={() => navigate(AuthRoutes.LOGIN)}
                  sx={{
                    background: "var(--layout-gradient-primary)",
                    color: "#fff",
                    fontWeight: 600,
                    textTransform: "none",
                    px: { xs: 2, md: 3 },
                    py: 1,
                    fontSize: { xs: "0.8rem", md: "1rem" },
                    ml: 1,
                  }}
                >
                  Login
                </Button>
              </>
            ) : (
              // Logged In Menu
              <>
                {!isMobile && (
                  <>
                    <Button
                      startIcon={<People />}
                      sx={{
                        color: "#fff",
                        fontWeight: 900,
                        fontSize: { xs: "0.8rem", md: "1rem" },
                        textTransform: "none",
                      }}
                      onClick={() => navigate(DashboardRoutes.CONNECTIONS)}
                    >
                      Conexões
                    </Button>
                    <Button
                      startIcon={<VideoCall />}
                      sx={{
                        color: "#fff",
                        fontWeight: 900,
                        fontSize: { xs: "0.8rem", md: "1rem" },
                        textTransform: "none",
                      }}
                      onClick={() => navigate(DashboardRoutes.PUBLISHED_PROJECTS)}
                    >
                      Projetos
                    </Button>
                    <Button
                      startIcon={<Report />}
                      sx={{
                        color: "#fff",
                        fontWeight: 900,
                        fontSize: { xs: "0.8rem", md: "1rem" },
                        textTransform: "none",
                      }}
                      onClick={() => navigate(DashboardRoutes.MY_COMPLAINTS)}
                    >
                      Denúncias
                    </Button>
                  </>
                )}

                <Stack direction="row" alignItems="center" spacing={1}>
                  <IconButton
                    sx={{
                      color: (theme) => theme.palette.primary.main,
                      position: "relative",
                      left: {
                        xs: "5rem",
                        md: 0,
                      },
                    }}
                    onClick={handleNotificationMenuOpen}
                  >
                    <Badge badgeContent={unreadCount} color="primary">
                      <Notifications />
                    </Badge>
                  </IconButton>
                  {/* <IconButton sx={{ color: "#dc3545" }}>
                  <Warning />
                </IconButton> */}
                  <IconButton
                    onClick={handleProfileMenuOpen}
                    sx={{
                      background: "var(--layout-gradient-primary)",
                      color: "#fff",
                      width: 40,
                      height: 40,
                      ml: 1,
                      "&:hover": {
                        background: "var(--layout-gradient-primary)",
                        opacity: 0.9,
                      },
                      display: { xs: "none ", md: "flex" },
                    }}
                  >
                    {user?.profile_image_path ? (
                      <img
                        src={user.profile_image_path}
                        alt="Profile"
                        style={{
                          width: "100%",
                          height: "100%",
                          borderRadius: "50%",
                          objectFit: "cover",
                        }}
                      />
                    ) : (
                      <AccountCircle />
                    )}
                  </IconButton>
                </Stack>
              </>
            )}
          </Stack>
        </Box>
      </Toolbar>

      <Drawer
        anchor="left"
        open={sidebarOpen}
        onClose={handleSidebarClose}
        sx={{
          "& .MuiDrawer-paper": {
            width: 280,
            backgroundColor: "#FCFDFF",
            borderRight: "1px solid #B0C7E6",
            boxShadow: "0px 4px 12px rgba(0, 74, 173, 0.15)",
            display: "flex",
            flexDirection: "column",
          },
        }}
      >
        <Box sx={{ p: 2, borderBottom: "1px solid #B0C7E6" }}>
          <Box
            component="img"
            src={logo}
            alt="Logo"
            sx={{
              width: "120px",
              height: "auto",
              display: "block",
              margin: "0 auto",
            }}
          />
        </Box>

        <List sx={{ pt: 2, flexGrow: 1 }}>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                navigate(DashboardRoutes.MY_PROJECTS);
                handleSidebarClose();
              }}
              sx={{
                py: 1.5,
                mx: 1,
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#dfe7f3",
                },
              }}
            >
              <ListItemIcon>
                <Assignment sx={{ color: (theme) => theme.palette.primary.main }} />
              </ListItemIcon>
              <ListItemText
                primary="Meus projetos"
                sx={{
                  "& .MuiTypography-root": {
                    color: (theme) => theme.palette.primary.main,
                    fontWeight: 500,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                navigate(DashboardRoutes.MANAGE_CONNECTIONS);
                handleSidebarClose();
              }}
              sx={{
                py: 1.5,
                mx: 1,
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#dfe7f3",
                },
              }}
            >
              <ListItemIcon>
                <CreditCard sx={{ color: (theme) => theme.palette.primary.main }} />
              </ListItemIcon>
              <ListItemText
                primary="Gerenciar conexões"
                sx={{
                  "& .MuiTypography-root": {
                    color: (theme) => theme.palette.primary.main,
                    fontWeight: 500,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                navigate(DashboardRoutes.MY_COMPLAINTS);
                handleSidebarClose();
              }}
              sx={{
                py: 1.5,
                mx: 1,
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#dfe7f3",
                },
              }}
            >
              <ListItemIcon>
                <ReportProblem sx={{ color: (theme) => theme.palette.primary.main }} />
              </ListItemIcon>
              <ListItemText
                primary="Minhas denúncias"
                sx={{
                  "& .MuiTypography-root": {
                    color: (theme) => theme.palette.primary.main,
                    fontWeight: 500,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <Divider sx={{ my: 2, mx: 1 }} />

          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                navigate(DashboardRoutes.CONNECTIONS);
                handleSidebarClose();
              }}
              sx={{
                py: 1.5,
                mx: 1,
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#dfe7f3",
                },
              }}
            >
              <ListItemIcon>
                <People sx={{ color: (theme) => theme.palette.primary.main }} />
              </ListItemIcon>
              <ListItemText
                primary="Conexões"
                sx={{
                  "& .MuiTypography-root": {
                    color: (theme) => theme.palette.primary.main,
                    fontWeight: 500,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                navigate(DashboardRoutes.PUBLISHED_PROJECTS);
                handleSidebarClose();
              }}
              sx={{
                py: 1.5,
                mx: 1,
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#dfe7f3",
                },
              }}
            >
              <ListItemIcon>
                <VideoCall sx={{ color: (theme) => theme.palette.primary.main }} />
              </ListItemIcon>
              <ListItemText
                primary="Projetos"
                sx={{
                  "& .MuiTypography-root": {
                    color: (theme) => theme.palette.primary.main,
                    fontWeight: 500,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>
        </List>

        <Box sx={{ borderTop: "1px solid #B0C7E6", pt: 2 }}>
          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                handleGoToProfile();
                handleSidebarClose();
              }}
              sx={{
                py: 1.5,
                mx: 1,
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#dfe7f3",
                },
              }}
            >
              <ListItemIcon>
                <Person sx={{ color: (theme) => theme.palette.primary.main }} />
              </ListItemIcon>
              <ListItemText
                primary="Meu Perfil"
                sx={{
                  "& .MuiTypography-root": {
                    color: (theme) => theme.palette.primary.main,
                    fontWeight: 500,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>

          <ListItem disablePadding>
            <ListItemButton
              onClick={() => {
                handleLogout();
                handleSidebarClose();
              }}
              sx={{
                py: 1.5,
                mx: 1,
                borderRadius: "8px",
                "&:hover": {
                  backgroundColor: "#dfe7f3",
                },
              }}
            >
              <ListItemIcon>
                <Logout sx={{ color: "#dc3545" }} />
              </ListItemIcon>
              <ListItemText
                primary="Logout"
                sx={{
                  "& .MuiTypography-root": {
                    color: "#dc3545",
                    fontWeight: 500,
                  },
                }}
              />
            </ListItemButton>
          </ListItem>
        </Box>
      </Drawer>

      {/* Dropdown Menu do Perfil */}
      <Menu
        anchorEl={profileMenuAnchor}
        open={Boolean(profileMenuAnchor)}
        onClose={handleProfileMenuClose}
        anchorOrigin={{
          vertical: "bottom",
          horizontal: isMobile ? "left" : "right",
        }}
        transformOrigin={{
          vertical: "top",
          horizontal: isMobile ? "left" : "right",
        }}
        slotProps={{
          paper: {
            sx: {
              backgroundColor: "#FCFDFF",
              border: "1px solid #B0C7E6",
              borderRadius: "12px",
              boxShadow: "0px 4px 12px rgba(0, 74, 173, 0.15)",
              minWidth: { xs: 140, md: 200 },
              maxWidth: "90vw",
              mt: 1,
              // Garante que o menu não saia da tela
              position: "absolute",
              overflow: "visible",
            },
          },
        }}
        // Garante que o menu se ajuste automaticamente para não sair da viewport
        disablePortal={false}
        keepMounted={false}
      >
        <MenuItem onClick={handleGoToProfile}>
          <ListItemIcon>
            <Person fontSize="small" sx={{ color: (theme) => theme.palette.primary.main }} />
          </ListItemIcon>
          <ListItemText
            primary="Meu Perfil"
            sx={{ color: (theme) => theme.palette.primary.main }}
          />
        </MenuItem>
        <Divider />
        <MenuItem onClick={handleLogout}>
          <ListItemIcon>
            <Logout fontSize="small" sx={{ color: "#dc3545" }} />
          </ListItemIcon>
          <ListItemText
            primary="Logout"
            sx={{
              "& .MuiTypography-root": {
                color: "#dc3545",
                fontWeight: 400,
              },
            }}
          />
        </MenuItem>
      </Menu>

      {/* Dropdown de Notificações */}
      <NotificationDropdown
        anchorEl={notificationMenuAnchor}
        open={Boolean(notificationMenuAnchor)}
        onClose={handleNotificationMenuClose}
      />

      {/* Navigation Tabs for Logged In Users */}
      {isAuthenticated && !isMobile && (
        <Paper
          elevation={0}
          sx={{
            bgcolor: "#dfe7f3",
            borderBottom: "1px solid #b0c7e6",
          }}
        >
          <Tabs
            value={activeTab}
            variant={isMobile ? "scrollable" : "standard"}
            sx={{
              "& .MuiTab-root": {
                color: "#567bad",
                fontWeight: 100,
                textTransform: "none",
                minHeight: 50,
                fontSize: { xs: "0.7rem", md: "0.9rem" },
                "&.Mui-selected": {
                  fontWeight: 900,
                  color: "#567bad",
                },
              },
              "& .MuiTabs-indicator": {
                backgroundColor: "#567bad",
              },
              "& .MuiTabs-list": {
                justifyContent: "center",
                gap: { xs: 2, md: 10 },
              },
            }}
          >
            <Tab
              value={HEADER_TABS.NONE}
              sx={{
                display: "none",
              }}
            />
            <Tab
              value={HEADER_TABS.PROJECTS}
              icon={<Assignment />}
              iconPosition="start"
              label="Meus projetos"
              sx={{
                "& .MuiTab-iconWrapper": {
                  marginRight: 1,
                  fontSize: { xs: "16px", md: "20px" },
                },
              }}
              onClick={() => navigate(DashboardRoutes.MY_PROJECTS)}
            />
            <Tab
              value={HEADER_TABS.CONNECTIONS}
              icon={<CreditCard />}
              iconPosition="start"
              label="Gerenciar conexões"
              sx={{
                "& .MuiTab-iconWrapper": {
                  marginRight: 1,
                  fontSize: { xs: "16px", md: "20px" },
                },
              }}
              onClick={() => navigate(DashboardRoutes.MANAGE_CONNECTIONS)}
            />
            <Tab
              value={HEADER_TABS.REPORTS}
              icon={<ReportProblem />}
              iconPosition="start"
              label="Minhas denúncias"
              sx={{
                "& .MuiTab-iconWrapper": {
                  marginRight: 1,
                  fontSize: { xs: "16px", md: "20px" },
                },
              }}
              onClick={() => navigate(DashboardRoutes.MY_COMPLAINTS)}
            />
          </Tabs>
        </Paper>
      )}
    </AppBar>
  );
};

export default Header;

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
  Grid,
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
  Warning,
  AccountCircle,
  PersonRemove,
  ReportProblem,
} from "@mui/icons-material";
import logo from "@/assets/imgs/logo.svg";
import { AuthRoutes } from "@/router/authRoutes";
import { useAppDispatch, useAppSelector } from "@/stores";
import { setActiveTab, HEADER_TABS, type HeaderTab } from "@/stores/layout/header";
import { DashboardRoutes } from "@/router/dashboardRoutes";

interface HeaderProps {
  isLoggedIn: boolean;
}

const Header = ({ isLoggedIn }: HeaderProps) => {
  const dispatch = useAppDispatch();
  const { activeTab } = useAppSelector((state) => state.header);

  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down("sm"));

  const handleTabChange = (_event: React.SyntheticEvent, newValue: HeaderTab) => {
    dispatch(setActiveTab(newValue));
  };

  return (
    <AppBar
      elevation={0}
      sx={{
        bgcolor: "#fff",
        borderRadius: 0,
        position: "sticky",
        top: 0,
        zIndex: 10,
      }}
    >
      <Toolbar
        sx={{
          justifyContent: "center",
          py: 1,
          px: { xs: 2, sm: 3 },
          gap: 3,
          boxShadow: "0 2px 5px rgba(0, 74, 173, 0.2)",
        }}
      >
        {/* Logo */}
        <Box
          component="img"
          src={logo}
          alt="Logo"
          sx={{
            width: "8rem",
            height: "auto",
            cursor: "pointer",
          }}
          onClick={() => navigate(DashboardRoutes.DASHBOARD_HOME)}
        />

        {/* Search Container */}
        {!isSmallMobile && (
          <Paper
            component="form"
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
              type="button"
              sx={{
                p: "10px",
                color: "var(--layout-base-color)",
              }}
              aria-label="search"
            >
              <Search />
            </IconButton>
            <InputBase
              sx={{
                ml: 1,
                flex: 1,
                color: "var(--layout-base-color)",
                fontSize: "0.8rem",
                "& .MuiInputBase-input::placeholder": {
                  color: "var(--layout-base-color)",
                  fontWeight: 900,
                  opacity: 1,
                },
              }}
              placeholder="Qual serviço você procura?"
              inputProps={{ "aria-label": "search services" }}
            />
          </Paper>
        )}

        {/* Menu */}
        <Stack direction="row" alignItems="center" spacing={1}>
          {!isLoggedIn ? (
            // Guest Menu
            <>
              {!isMobile && (
                <>
                  <Button
                    startIcon={<Home />}
                    sx={{
                      color: "var(--layout-base-color)",
                      fontWeight: 900,
                      fontSize: "1rem",
                      textTransform: "none",
                    }}
                  >
                    Início
                  </Button>
                  <Button
                    startIcon={<CreditCard />}
                    sx={{
                      color: "var(--layout-base-color)",
                      fontWeight: 900,
                      fontSize: "1rem",
                      textTransform: "none",
                    }}
                  >
                    Serviços
                  </Button>
                  <Button
                    startIcon={<HelpOutline />}
                    sx={{
                      color: "var(--layout-base-color)",
                      fontWeight: 900,
                      fontSize: "1rem",
                      textTransform: "none",
                    }}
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
                  px: 3,
                  py: 1,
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
                      color: "var(--layout-base-color)",
                      fontWeight: 900,
                      fontSize: "1rem",
                      textTransform: "none",
                    }}
                    onClick={() => navigate(DashboardRoutes.CONNECTIONS)}
                  >
                    Conexões
                  </Button>
                  <Button
                    startIcon={<VideoCall />}
                    sx={{
                      color: "var(--layout-base-color)",
                      fontWeight: 900,
                      fontSize: "1rem",
                      textTransform: "none",
                    }}
                    onClick={() => navigate(DashboardRoutes.PUBLISHED_PROJECTS)}
                  >
                    Projetos
                  </Button>
                </>
              )}

              <Stack direction="row" alignItems="center" spacing={1}>
                <IconButton sx={{ color: "var(--layout-base-color)" }}>
                  <Badge badgeContent={4} color="primary">
                    <Notifications />
                  </Badge>
                </IconButton>
                <IconButton sx={{ color: "#dc3545" }}>
                  <Warning />
                </IconButton>
                <IconButton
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
                  }}
                >
                  <AccountCircle />
                </IconButton>
              </Stack>
            </>
          )}
        </Stack>
      </Toolbar>

      {/* Navigation Tabs for Logged In Users */}
      {isLoggedIn && (
        <Paper
          elevation={0}
          sx={{
            bgcolor: "#dfe7f3",
            borderBottom: "1px solid #b0c7e6",
          }}
        >
          <Tabs
            value={activeTab}
            onChange={handleTabChange}
            variant="standard"
            sx={{
              "& .MuiTab-root": {
                color: "#567bad",
                fontWeight: 100,
                textTransform: "none",
                minHeight: 50,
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
                gap: 10,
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
              value={HEADER_TABS.PROFILE}
              icon={<PersonRemove />}
              iconPosition="start"
              label="Meu perfil"
              sx={{
                "& .MuiTab-iconWrapper": {
                  marginRight: 1,
                  fontSize: "20px",
                },
              }}
              onClick={() => navigate(DashboardRoutes.PROFILE)}
            />
            <Tab
              value={HEADER_TABS.PROJECTS}
              icon={<VideoCall />}
              iconPosition="start"
              label="Meus projetos"
              sx={{
                "& .MuiTab-iconWrapper": {
                  marginRight: 1,
                  fontSize: "20px",
                },
              }}
            />
            <Tab
              value={HEADER_TABS.CONNECTIONS}
              icon={<CreditCard />}
              iconPosition="start"
              label="Gerenciar conexões"
              sx={{
                "& .MuiTab-iconWrapper": {
                  marginRight: 1,
                  fontSize: "20px",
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
                  fontSize: "20px",
                },
              }}
            />
          </Tabs>
        </Paper>
      )}
    </AppBar>
  );
};

export default Header;

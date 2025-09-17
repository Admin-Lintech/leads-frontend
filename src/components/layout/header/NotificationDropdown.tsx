import React, { useEffect, useState } from "react";
import {
  Menu,
  MenuItem,
  Typography,
  Box,
  CircularProgress,
  Button,
  IconButton,
  useTheme,
  useMediaQuery,
} from "@mui/material";
import { Notifications as NotificationsIcon, MarkEmailRead } from "@mui/icons-material";
import { useAppDispatch, useAppSelector } from "@/stores";
import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  markAsReadBulk,
  type Notification,
} from "@/stores/notification/notificationAction";
import { useNavigate } from "react-router-dom";

interface NotificationDropdownProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
}

const NotificationDropdown: React.FC<NotificationDropdownProps> = ({ anchorEl, open, onClose }) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isSmallMobile = useMediaQuery(theme.breakpoints.down("sm"));
  const { notifications, loading, unreadCount, markingAsRead } =
    useAppSelector((state) => state.notifications);

  const [hasLoadedOnOpen, setHasLoadedOnOpen] = useState(false);

  // Carregar notificações quando o dropdown abre
  useEffect(() => {
    if (open && !hasLoadedOnOpen) {
      dispatch(fetchNotifications({ page: 1, limit: 5 }));
      setHasLoadedOnOpen(true);
    }
    if (!open) {
      setHasLoadedOnOpen(false);
    }
  }, [open, dispatch, hasLoadedOnOpen]);

  // Marcar as 5 primeiras notificações como lidas quando o modal abrir
  useEffect(() => {
    if (open && notifications.length > 0 && hasLoadedOnOpen) {
      const unreadNotifications = notifications
        .filter((notification) => !notification.read_at)
        .slice(0, 5);

      if (unreadNotifications.length > 0) {
        const notificationIds = unreadNotifications.map((notification) => notification.id);
        dispatch(markAsReadBulk(notificationIds));
      }
    }
  }, [open, notifications, hasLoadedOnOpen, dispatch]);

  const handleNotificationClick = async (notification: Notification) => {
    // Marcar como lida se não estiver lida
    if (!notification.read_at) {
      await dispatch(markNotificationAsRead(notification.id));
    }

    // Navegar se houver link
    if (notification.link || notification.data.link) {
      const link = notification.link || notification.data.link;
      navigate(link as string);
    }

    onClose();
  };

  const handleMarkAllAsRead = async () => {
    if (unreadCount > 0) {
      await dispatch(markAllNotificationsAsRead());
    }
  };

  const formatTimeAgo = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffInMs = now.getTime() - date.getTime();
      const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
      const diffInDays = Math.floor(diffInHours / 24);

      if (diffInHours < 1) {
        return "há poucos minutos";
      } else if (diffInHours < 24) {
        return `há ${diffInHours}h`;
      } else if (diffInDays < 7) {
        return `há ${diffInDays}d`;
      } else {
        return date.toLocaleDateString("pt-BR");
      }
    } catch {
      return "há pouco tempo";
    }
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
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
            width: { xs: 280, sm: 350, md: 400 },
            maxWidth: "90vw",
            maxHeight: { xs: 350, md: 400 },
            mt: 1,
            overflowY: "auto",
            // Garante que o menu não saia da tela
            position: "relative",

            "&::-webkit-scrollbar": {
              width: "4px",
            },
            "&::-webkit-scrollbar-track": {
              backgroundColor: "transparent",
              marginTop: "10px",
              marginBottom: "10px",
            },
            "&::-webkit-scrollbar-thumb": {
              backgroundColor: "rgba(176, 199, 230, 0.6)",
              borderRadius: "6px",
              "&:hover": {
                backgroundColor: "rgba(0, 74, 173, 0.8)",
              },
            },
            "&::-webkit-scrollbar-thumb:active": {
              backgroundColor: "#003285",
            },
            "&::-webkit-scrollbar-button": {
              display: "none",
            },
            "&::-webkit-scrollbar-corner": {
              display: "none",
            },
          },
        },
        root: {
          sx: {
            "& .MuiList-root": {
              width: "100%",
              padding: 0,
            },
          },
        },
      }}
      // Garante que o menu se ajuste automaticamente para não sair da viewport
      disablePortal={false}
      keepMounted={false}
    >
      {/* Header */}
      <Box sx={{ p: { xs: 1.5, md: 2 }, borderBottom: "1px solid #E0E0E0" }}>
        <Box sx={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Typography variant="h6" sx={{ color: "#004AAD", fontWeight: 600, fontSize: { xs: "1rem", md: "1.25rem" } }}>
            Notificações
          </Typography>
          {unreadCount > 0 && (
            <Button
              size="small"
              startIcon={<MarkEmailRead />}
              onClick={handleMarkAllAsRead}
              disabled={markingAsRead}
              sx={{
                color: "#004AAD",
                fontSize: { xs: "0.7rem", md: "0.75rem" },
                textTransform: "none",
                px: { xs: 1, md: 2 },
              }}
            >
              {isSmallMobile ? "Marcar lidas" : "Marcar todas como lidas"}
            </Button>
          )}
        </Box>
      </Box>

      {/* Content */}
      <Box sx={{ width: "100%" }}>
        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", p: { xs: 2, md: 3 } }}>
            <CircularProgress size={24} />
          </Box>
        ) : notifications.length === 0 ? (
          <Box sx={{ p: { xs: 2, md: 3 }, textAlign: "center" }}>
            <NotificationsIcon sx={{ fontSize: { xs: 36, md: 48 }, color: "#B0C7E6", mb: 1 }} />
            <Typography variant="body2" sx={{ color: "#666", fontSize: { xs: "0.75rem", md: "0.875rem" } }}>
              Nenhuma notificação encontrada
            </Typography>
            <Typography variant="body2" sx={{ mt: 1, color: "#999", fontSize: { xs: "0.7rem", md: "0.8rem" } }}>
              Os dados aparecerão aqui quando houver atividade
            </Typography>
          </Box>
        ) : (
          notifications.map((notification) => {
            const message = notification.data.message || notification.message;
            return (
              <MenuItem
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                sx={{
                  py: { xs: 1, md: 1.5 },
                  px: { xs: 1.5, md: 2 },
                  borderBottom: "1px solid #F0F0F0",
                  backgroundColor: !notification.read_at ? "#F8F9FA" : "transparent",
                  "&:hover": {
                    backgroundColor: "#E3F2FD",
                  },
                  width: "100%",
                  minWidth: 0,
                  whiteSpace: "normal",
                  overflow: "hidden",
                  textOverflow: "ellipsis",
                  wordWrap: "break-word",
                }}
              >
                <Box
                  sx={{
                    width: "100%",
                    display: "flex",
                    alignItems: "flex-start",
                    gap: 1,
                    minWidth: 0,
                  }}
                >
                  <Box
                    sx={{
                      width: "100%",
                      minWidth: 0,
                      overflow: "hidden",
                    }}
                  >
                    <Box sx={{ display: "flex", alignItems: "center", gap: 1, mb: 0.5 }}>
                      {!notification.read_at && (
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: "50%",
                            backgroundColor: "#1976d2",
                            flexShrink: 0,
                          }}
                        />
                      )}
                    </Box>

                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: "#004AAD",
                        fontWeight: 600,
                        fontSize: { xs: "0.8rem", md: "0.875rem" },
                        mb: 0.5,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: 2,
                        WebkitBoxOrient: "vertical",
                        wordBreak: "break-word",
                      }}
                    >
                      {notification.data.title || notification.title}
                    </Typography>

                    <Typography
                      variant="body2"
                      sx={{
                        color: "#666",
                        fontSize: { xs: "0.75rem", md: "0.8rem" },
                        lineHeight: 1.3,
                        mb: 0.5,
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        display: "-webkit-box",
                        WebkitLineClamp: { xs: 2, md: 3 },
                        WebkitBoxOrient: "vertical",
                        wordBreak: "break-word",
                        hyphens: "auto",
                      }}
                    >
                      {message}
                    </Typography>

                    <Typography
                      variant="caption"
                      sx={{
                        color: "#999",
                        fontSize: { xs: "0.65rem", md: "0.7rem" },
                        // Garantir que a data não quebre
                        whiteSpace: "nowrap",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                      }}
                    >
                      {formatTimeAgo(notification.created_at)}
                    </Typography>
                  </Box>
                </Box>
              </MenuItem>
            );
          })
        )}
      </Box>

      {/* Footer */}
      {
        <Box sx={{ p: { xs: 1, md: 1.5 }, borderTop: "1px solid #E0E0E0", textAlign: "center" }}>
          <Button
            size="small"
            sx={{
              color: "#004AAD",
              fontSize: { xs: "0.7rem", md: "0.75rem" },
              textTransform: "none",
              px: { xs: 1, md: 2 },
            }}
            onClick={() => {
              navigate("/dashboard/notificacoes");
              onClose();
            }}
          >
            {isSmallMobile ? "Ver todas" : "Ver todas as notificações"}
          </Button>
        </Box>
      }
    </Menu>
  );
};

export default NotificationDropdown;

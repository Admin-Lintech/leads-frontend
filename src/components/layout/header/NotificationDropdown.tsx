import React, { useEffect, useState } from 'react';
import {
  Menu,
  MenuItem,
  Typography,
  Box,
  CircularProgress,
  Button,
  Chip,
  IconButton,
} from '@mui/material';
import { 
  Notifications as NotificationsIcon,
  Launch,
  MarkEmailRead
} from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '@/stores';
import {
  fetchNotifications,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  markAsReadBulk,
  type Notification,
} from '@/stores/notification/notificationAction';
import { useNavigate } from 'react-router-dom';

interface NotificationDropdownProps {
  anchorEl: HTMLElement | null;
  open: boolean;
  onClose: () => void;
}

const NotificationDropdown: React.FC<NotificationDropdownProps> = ({
  anchorEl,
  open,
  onClose,
}) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();
  const { notifications, loading, unreadCount, markingAsRead, currentPage, lastPage } = useAppSelector(
    (state) => state.notifications
  );

  const [hasLoadedOnOpen, setHasLoadedOnOpen] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);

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
        .filter(notification => !notification.read_at)
        .slice(0, 5);
      
      if (unreadNotifications.length > 0) {
        const notificationIds = unreadNotifications.map(notification => notification.id);
        dispatch(markAsReadBulk(notificationIds));
      }
    }
  }, [open, notifications, hasLoadedOnOpen, dispatch]);

  const handleLoadMore = async () => {
    setLoadingMore(true);
    try {
      const nextPage = currentPage + 1;
      await dispatch(fetchNotifications({ page: nextPage, limit: 5, read_status: 'unread' }));
    } finally {
      setLoadingMore(false);
    }
  };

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

  const formatNotificationType = (type: string) => {
    const types: Record<string, { label: string; color: 'default' | 'primary' | 'secondary' | 'error' | 'info' | 'success' | 'warning' }> = {
      new_job_published: { label: 'Novo Projeto', color: 'primary' },
      first_connection: { label: 'Conexão', color: 'success' },
      complaint_reviewed: { label: 'Denúncia', color: 'warning' },
    };
    return types[type] || { label: 'Notificação', color: 'default' };
  };

  const formatTimeAgo = (dateString: string) => {
    try {
      const date = new Date(dateString);
      const now = new Date();
      const diffInMs = now.getTime() - date.getTime();
      const diffInHours = Math.floor(diffInMs / (1000 * 60 * 60));
      const diffInDays = Math.floor(diffInHours / 24);

      if (diffInHours < 1) {
        return 'há poucos minutos';
      } else if (diffInHours < 24) {
        return `há ${diffInHours}h`;
      } else if (diffInDays < 7) {
        return `há ${diffInDays}d`;
      } else {
        return date.toLocaleDateString('pt-BR');
      }
    } catch {
      return 'há pouco tempo';
    }
  };

  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'right',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'right',
      }}
      sx={{
        '& .MuiPaper-root': {
          backgroundColor: '#FCFDFF',
          border: '1px solid #B0C7E6',
          borderRadius: '12px',
          boxShadow: '0px 4px 12px rgba(0, 74, 173, 0.15)',
          minWidth: 380,
          maxWidth: 450,
          maxHeight: 500,
          mt: 1,
        },
      }}
    >
      {/* Header */}
      <Box sx={{ p: 2, borderBottom: '1px solid #E0E0E0' }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Typography variant="h6" sx={{ color: '#004AAD', fontWeight: 600 }}>
            Notificações
          </Typography>
          {unreadCount > 0 && (
            <Button
              size="small"
              startIcon={<MarkEmailRead />}
              onClick={handleMarkAllAsRead}
              disabled={markingAsRead}
              sx={{
                color: '#004AAD',
                fontSize: '0.75rem',
                textTransform: 'none',
              }}
            >
              Marcar todas como lidas
            </Button>
          )}
        </Box>
      </Box>

      {/* Content */}
      <Box sx={{ maxHeight: 350, overflow: 'auto' }}>
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
            <CircularProgress size={24} />
          </Box>
        ) : notifications.length === 0 ? (
          <Box sx={{ p: 3, textAlign: 'center' }}>
            <NotificationsIcon sx={{ fontSize: 48, color: '#B0C7E6', mb: 1 }} />
            <Typography variant="body2" sx={{ color: '#666' }}>
              Nenhuma notificação encontrada
            </Typography>
          </Box>
        ) : (
          notifications.map((notification) => {
            const typeInfo = formatNotificationType(notification.data.type || notification.type);
            const hasLink = notification.link || notification.data.link;

            return (
              <MenuItem
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                sx={{
                  py: 1.5,
                  px: 2,
                  borderBottom: '1px solid #F0F0F0',
                  backgroundColor: !notification.read_at ? '#F8F9FA' : 'transparent',
                  '&:hover': {
                    backgroundColor: '#E3F2FD',
                  },
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  minHeight: 'auto',
                }}
              >
                <Box sx={{ width: '100%', display: 'flex', alignItems: 'flex-start', gap: 1 }}>
                  <Box sx={{ flex: 1 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Chip
                        label={typeInfo.label}
                        size="small"
                        color={typeInfo.color}
                        sx={{ fontSize: '0.7rem', height: 20 }}
                      />
                      {!notification.read_at && (
                        <Box
                          sx={{
                            width: 8,
                            height: 8,
                            borderRadius: '50%',
                            backgroundColor: '#1976d2',
                          }}
                        />
                      )}
                    </Box>
                    
                    <Typography
                      variant="subtitle2"
                      sx={{
                        color: '#004AAD',
                        fontWeight: 600,
                        fontSize: '0.875rem',
                        mb: 0.5,
                      }}
                    >
                      {notification.data.title || notification.title}
                    </Typography>
                    
                    <Typography
                      variant="body2"
                      sx={{
                        color: '#666',
                        fontSize: '0.8rem',
                        lineHeight: 1.3,
                        mb: 0.5,
                      }}
                    >
                      {notification.data.message || notification.message}
                    </Typography>
                    
                    <Typography
                      variant="caption"
                      sx={{
                        color: '#999',
                        fontSize: '0.7rem',
                      }}
                    >
                      {formatTimeAgo(notification.created_at)}
                    </Typography>
                  </Box>
                  
                  {hasLink && (
                    <IconButton size="small" sx={{ color: '#004AAD' }}>
                      <Launch fontSize="small" />
                    </IconButton>
                  )}
                </Box>
              </MenuItem>
            );
          })
        )}
      </Box>

      {/* Footer */}
      {(
        <Box sx={{ p: 1, borderTop: '1px solid #E0E0E0', textAlign: 'center' }}>
          <Button
            size="small"
            sx={{
              color: '#004AAD',
              fontSize: '0.75rem',
              textTransform: 'none',
            }}
            onClick={() => {
              navigate('/dashboard/notificacoes');
              onClose();
            }}
          >
            Ver todas as notificações
          </Button>
        </Box>
      )}
    </Menu>
  );
};

export default NotificationDropdown;
